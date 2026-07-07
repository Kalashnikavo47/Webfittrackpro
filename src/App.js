
  import React, { useState,useEffect } from "react";
  import "./App.css";
  import { supabase } from "./supabase"

  function App() {
    const [workouts, setWorkouts] = useState([]);
    const [exercise, setExercise] = useState("");
    const [sets, setSets] = useState("");
    const [reps, setReps] = useState("");
    const [weight, setWeight] = useState("");
    const [bodyWeight, setBodyWeight] = useState("");
    const [currentBodyWeight, setCurrentBodyWeight] = useState("");
    const [height, setHeight] = useState("");
    const [weightBMI, setWeightBMI] = useState("");
    const [bmi, setBmi] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  const [sleep, setSleep] = useState("");
  const [energy, setEnergy] = useState("");
  const [soreness, setSoreness] = useState("");
  const [score, setScore] = useState("");
  const [message, setMessage] = useState("");

  const [currentWeightGoal, setCurrentWeightGoal] = useState("");
  const [goalWeight, setGoalWeight] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [prediction, setPrediction] = useState("");
  const [food, setFood] = useState("");
  const [quantity, setQuantity] = useState("");
  const [nutrition, setNutrition] = useState("");

  const [proteinGoal, setProteinGoal] = useState(120);
  const [totalProtein, setTotalProtein] = useState(0);

  const [session, setSession] = useState(null);
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authLoading, setAuthLoading] = useState(true);

useEffect(() => {
  const checkSession = async () => {
    const { data } = await supabase.auth.getSession();

    setSession(data.session);
    setAuthLoading(false);
  };

  checkSession();

  const {
    data: { subscription },
  } = supabase.auth.onAuthStateChange((event, session) => {
    setSession(session);
  });

  return () => {
    subscription.unsubscribe();
  };
}, []); 

useEffect(() => {
  if (!session) return;

  const fetchWorkouts = async () => {
    const { data, error } = await supabase
      .from("workouts")
      .select("*")
      .eq("user_id", session.user.id);

    if (error) {
      console.log(error);
      alert(error.message);
    } else {
      setWorkouts(data);
    }
  };

  fetchWorkouts();
}, [session]);

  const handleSignUp = async () => {
    const { error } = await supabase.auth.signUp({
      email: authEmail,
      password: authPassword,
    });
    if (error) alert(error.message);
    else alert("Check your email to confirm your account!");
  };

  const handleSignIn = async () => {
    const { error } = await supabase.auth.signInWithPassword({
      email: authEmail,
      password: authPassword,
    });
    if (error) alert(error.message);
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
  };

  useEffect(() => {
    localStorage.setItem(
      "workouts",
      JSON.stringify(workouts)
    );
  }, [workouts]);

  const calculateBMI = () => {
    const h = height / 100;

    if (!height || !weightBMI) {
      alert("Enter height and weight");
      return;
    }

    const result =
      (weightBMI / (h * h)).toFixed(2);
    console.log(result);
    setBmi(result);
  };
    const calculateReadiness = () => {
    const readiness =
      (sleep * 10) +
      (energy * 5) -
      (soreness * 3);

    setScore(Math.min(readiness, 100));

    if (readiness >= 80) {
      setMessage("🔥 Ready for Heavy Training");
    } else if (readiness >= 50) {
      setMessage("💪 Moderate Workout Recommended");
    } else {
      setMessage("😴 Recovery Day Recommended");
    }
  };

  const predictGoalDate = () => {
    const difference =
      currentWeightGoal - goalWeight;

    const weeksNeeded =
      difference / 0.5;

    const totalDays =
      weeksNeeded * 7;

    const futureDate = new Date();

    futureDate.setDate(
      futureDate.getDate() + totalDays
    );

    setPrediction(
      futureDate.toDateString()
    );
  };
  const calculateNutrition = () => {
    const foods = {
      chicken: { protein: 31, calories: 165 },
      egg: { protein: 13, calories: 155 },
      paneer: { protein: 18, calories: 265 },
      rice: { protein: 2.7, calories: 130 },
      milk: { protein: 3.4, calories: 61 },
      banana: { protein: 1.1, calories: 89 },
      oats: { protein: 16.9, calories: 389 },
      soyabeans: { protein: 36, calories: 446 },
      almonds: { protein: 21, calories: 579 },
      peanut: { protein: 26, calories: 567 },
      chickpeas: { protein: 19, calories: 364 },
      tofu: { protein: 8, calories: 76 },
      fish: { protein: 22, calories: 206 },
      roti: { protein: 3, calories: 120 },
    };

    const item = foods[food.toLowerCase()];

    if (!item) {
      setNutrition("Food not found");
      return;
    }

    const factor = quantity / 100;

    const protein = (
      item.protein * factor
    ).toFixed(1);

    const calories = (
      item.calories * factor
    ).toFixed(0);

    setNutrition(
      `Protein: ${protein}g | Calories: ${calories}`
    );

    setTotalProtein(
      totalProtein + Number(protein)
    );
  };
  const addWorkout = async () => {
    const { error } = await supabase
      .from('workouts')
      .insert([
        {
          exercise,
          sets,
          reps,
          weight,
          user_id: session.user.id
        }
      ]);

    if (error) {
      console.log(error);
      alert('Error saving workout');
    } else {
      alert('Workout saved!');
    }
  };
    const saveBodyWeight = () => {
      if (!bodyWeight) {
        alert("Enter body weight");
        return;
      }

      setCurrentBodyWeight(bodyWeight);
      setBodyWeight("");
    };

    if (authLoading) return <p>Loading...</p>;

  if (!session) {
    return (
      <div className="container">
        <h1>FitTrack Pro</h1>
        <div className="card">
          <h2>Login / Sign Up</h2>
          <input
            type="email"
            placeholder="Email"
            value={authEmail}
            onChange={(e) => setAuthEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={authPassword}
            onChange={(e) => setAuthPassword(e.target.value)}
          />
          <button onClick={handleSignIn}>Sign In</button>
          <button onClick={handleSignUp}>Sign Up</button>
        </div>
      </div>
    );
  }
    return (
    <div className={`container ${darkMode ? "dark" : ""}`}>
      <h1>FitTrack Pro</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
      </button>
      <button onClick={handleSignOut}>Sign Out
      </button>

      <div className="card">
        <h2>Body Weight Tracker</h2>

        <input
          type="number"
          placeholder="Enter Body Weight (kg)"
          value={bodyWeight}
          onChange={(e) => setBodyWeight(e.target.value)}
        />

        <button onClick={saveBodyWeight}>
          Save Weight
        </button>

        {currentBodyWeight && (
          <p>Current Weight: {currentBodyWeight} kg</p>
        )}
      </div>

  <div className="card">
    <h2>Add Workout</h2>

          <input
            type="text"
            placeholder="Exercise Name"
            value={exercise}
            onChange={(e) => setExercise(e.target.value)}
          />

          <input
            type="number"
            placeholder="Sets"
            value={sets}
            onChange={(e) => setSets(e.target.value)}
          />

          <input
            type="number"
            placeholder="Reps"
            value={reps}
            onChange={(e) => setReps(e.target.value)}
          />

          <input
            type="number"
            placeholder="Weight (kg)"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />

          <button onClick={addWorkout}>Add Workout</button>
        </div>

  <div className="card">
    <h2>BMI Calculator</h2>
    <input
      type="number"
      placeholder="Height (cm)"
      value={height}
      onChange={(e) => setHeight(e.target.value)}
    />

    <input
      type="number"
      placeholder="Weight (kg)"
      value={weightBMI}
      onChange={(e) => setWeightBMI(e.target.value)}
    />

    <button onClick={calculateBMI}>
      Calculate BMI
    </button>
    {bmi && <h3>Your BMI: {bmi}</h3>}
  </div>
      
    <div className="card">
    <h2>🤖 AI Gym Readiness Score</h2>

    <input
      type="number"
      placeholder="Sleep Hours"
      value={sleep}
      onChange={(e) => setSleep(e.target.value)}
    />

    <input
      type="number"
      placeholder="Energy Level (1-10)"
      value={energy}
      onChange={(e) => setEnergy(e.target.value)}
    />

    <input
      type="number"
      placeholder="Muscle Soreness (1-10)"
      value={soreness}
      onChange={(e) => setSoreness(e.target.value)}
    />

    <button onClick={calculateReadiness}>
      Calculate Score
    </button>

    {score && (
      <>
        <h3>Score: {score}/100</h3>
        <p>{message}</p>
      </>
    )}
  </div>
  <div className="card">
    <h2>🎯 Goal Achievement Predictor</h2>

    <input
      type="number"
      placeholder="Current Weight"
      value={currentWeightGoal}
      onChange={(e) =>
        setCurrentWeightGoal(e.target.value)
      }
    />

    <input
      type="number"
      placeholder="Goal Weight"
      value={goalWeight}
      onChange={(e) =>
        setGoalWeight(e.target.value)
      }
    />

    <input
      type="number"
      placeholder="Workout Days Per Week"
      value={daysPerWeek}
      onChange={(e) =>
        setDaysPerWeek(e.target.value)
      }
    />

    <button onClick={predictGoalDate}>
      Predict Goal Date
    </button>

    {prediction && (
      <h3>
        Estimated Goal Date: {prediction}
      </h3>
    )}
  </div>
  <div className="card">
    <h2>🥗 AI Nutrition Analyzer</h2>

    <input
      type="text"
      placeholder="Food Name"
      value={food}
      onChange={(e) => setFood(e.target.value)}
    />

    <input
      type="number"
      placeholder="Quantity (g)"
      value={quantity}
      onChange={(e) => setQuantity(e.target.value)}
    />

    <button onClick={calculateNutrition}>
      Analyze Food
    </button>

    <p>{nutrition}</p>
  </div>

  <div className="card">
    <h2>💪 Daily Protein Tracker</h2>

    <h3>
      Total Protein: {totalProtein}g
    </h3>

    <input
      type="number"
      placeholder="Protein Goal"
      value={proteinGoal}
      onChange={(e) =>
        setProteinGoal(e.target.value)
      }
    />

    <p>
      Goal: {proteinGoal}g
    </p>

    <progress
      value={totalProtein}
      max={proteinGoal}
      style={{
        width: "100%",
        height: "25px"
      }}
    />

    <p>
      {Math.round(
        (totalProtein / proteinGoal) * 100
      )}% Completed
    </p>

    <button
      onClick={() => setTotalProtein(0)}
    >
      Reset Protein
    </button>
  </div>

  <div className="stats">
    <div
      className="stat-box"
      style={{
        background: darkMode ? "#1e293b" : "white",
        color: darkMode ? "white" : "black"
      }}
    >
      <h3>💪 Workouts</h3>
      <h2>{workouts.length}</h2>
    </div>

    <div
      className="stat-box"
      style={{
        background: darkMode ? "#1e293b" : "white",
        color: darkMode ? "white" : "black"
      }}
    >
      <h3>🥗 Protein</h3>
      <h2>{totalProtein}g</h2>
    </div>

    <div
      className="stat-box"
      style={{
        background: darkMode ? "#1e293b" : "white",
        color: darkMode ? "white" : "black"
      }}
    >
      <h3>⚖️ BMI</h3>
      <h2>{bmi || "-"}</h2>
    </div>
  </div>
      <div className="card">
    <h2>Dashboard</h2>

    <p>Total Workouts: {workouts.length}</p>

    <h3>Workout History</h3>

  {workouts.length === 0 ? (
    <p>No workouts added yet.</p>
  ) : (
    <ul>
      {workouts.map((workout, index) => (
        <li key={index}>
          {workout.exercise} | Sets: {workout.sets} |
          Reps: {workout.reps} | Weight: {workout.weight} kg
        </li>
      ))}
    </ul>
  )}
  </div>

  </div> 

  );
  }

  export default App;