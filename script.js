const workouts = {

    Beginner: {
        "Full Body": {
            Home: {
                warmup: [
                    "March in Place - 2 minutes",
                    "Arm Circles - 30 seconds",
                    "Light Stretching - 1 minute"
                ],
                exercise: [
                    "Bodyweight Squats - 10 repetitions",
                    "Wall Push-ups - 10 repetitions",
                    "Glute Bridges - 10 repetitions",
                    "Standing Knee Raises - 10 repetitions"
                ],
                cooldown: [
                    "Standing Forward Stretch - 30 seconds",
                    "Shoulder Stretch - 30 seconds",
                    "Deep Breathing - 1 minute"
                ]
            },
            Gym: {
                warmup: [
                    "Treadmill Walking - 5 minutes",
                    "Arm Circles - 30 seconds",
                    "Dynamic Leg Swings - 1 minute"
                ],
                exercise: [
                    "Leg Press - 10 repetitions",
                    "Chest Press Machine - 10 repetitions",
                    "Lat Pulldown - 10 repetitions",
                    "Stationary Cycling - 5 minutes"
                ],
                cooldown: [
                    "Slow Walking - 2 minutes",
                    "Leg Stretch - 30 seconds",
                    "Shoulder Stretch - 30 seconds"
                ]
            }
        },

        "Arms": {
            Home: {
                warmup: ["Arm Circles - 1 minute", "Shoulder Rolls - 1 minute"],
                exercise: ["Wall Push-ups - 10 reps", "Arm Raises - 12 reps", "Arm Circles - 15 reps"],
                cooldown: ["Triceps Stretch - 30 seconds", "Arm Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Treadmill Walk - 3 minutes", "Arm Circles - 1 minute"],
                exercise: ["Bicep Curls - 10 reps", "Triceps Pushdown - 10 reps", "Cable Curls - 10 reps"],
                cooldown: ["Biceps Stretch - 30 seconds", "Triceps Stretch - 30 seconds"]
            }
        },

        "Chest": {
            Home: {
                warmup: ["Arm Swings - 1 minute", "Shoulder Circles - 1 minute"],
                exercise: ["Wall Push-ups - 10 reps", "Knee Push-ups - 8 reps", "Standing Chest Press - 12 reps"],
                cooldown: ["Chest Stretch - 30 seconds", "Shoulder Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Treadmill Walk - 3 minutes", "Arm Circles - 1 minute"],
                exercise: ["Chest Press Machine - 10 reps", "Light Dumbbell Press - 10 reps", "Cable Fly - 10 reps"],
                cooldown: ["Chest Stretch - 30 seconds", "Arm Stretch - 30 seconds"]
            }
        },

        "Legs": {
            Home: {
                warmup: ["March in Place - 2 minutes", "Leg Swings - 1 minute"],
                exercise: ["Bodyweight Squats - 10 reps", "Reverse Lunges - 8 reps", "Glute Bridges - 10 reps"],
                cooldown: ["Hamstring Stretch - 30 seconds", "Quad Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Stationary Cycling - 5 minutes", "Leg Swings - 1 minute"],
                exercise: ["Leg Press - 10 reps", "Leg Curl - 10 reps", "Bodyweight Squats - 10 reps"],
                cooldown: ["Quad Stretch - 30 seconds", "Hamstring Stretch - 30 seconds"]
            }
        },

        "Abs": {
            Home: {
                warmup: ["March in Place - 2 minutes", "Torso Twists - 1 minute"],
                exercise: ["Knee Plank - 15 seconds", "Dead Bug - 10 reps", "Crunches - 10 reps"],
                cooldown: ["Child's Pose - 30 seconds", "Cobra Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Treadmill Walk - 3 minutes", "Torso Twists - 1 minute"],
                exercise: ["Cable Crunch - 10 reps", "Abdominal Machine - 10 reps", "Knee Raises - 10 reps"],
                cooldown: ["Cobra Stretch - 30 seconds", "Child's Pose - 30 seconds"]
            }
        },

        "Back": {
            Home: {
                warmup: ["Arm Circles - 1 minute", "Cat-Cow Stretch - 1 minute"],
                exercise: ["Bird Dog - 10 reps", "Superman Exercise - 10 reps", "Reverse Snow Angels - 10 reps"],
                cooldown: ["Child's Pose - 30 seconds", "Back Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Cycling - 3 minutes", "Arm Circles - 1 minute"],
                exercise: ["Lat Pulldown - 10 reps", "Seated Cable Row - 10 reps", "Back Extension - 10 reps"],
                cooldown: ["Lat Stretch - 30 seconds", "Back Stretch - 30 seconds"]
            }
        },

        "Cardio": {
            Home: {
                warmup: ["March in Place - 2 minutes", "Arm Swings - 1 minute"],
                exercise: ["March in Place - 2 minutes", "Step Touch - 2 minutes", "Low-Impact Jumping Jacks - 10 reps"],
                cooldown: ["Slow Walking - 2 minutes", "Leg Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Slow Treadmill Walk - 3 minutes", "Arm Swings - 1 minute"],
                exercise: ["Treadmill Walking - 5 minutes", "Stationary Bike - 5 minutes", "Elliptical - 3 minutes"],
                cooldown: ["Slow Walking - 2 minutes", "Leg Stretch - 30 seconds"]
            }
        }
    },

    Intermediate: {
        "Full Body": {
            Home: {
                warmup: ["Jumping Jacks - 2 minutes", "High Knees - 1 minute"],
                exercise: ["Squats - 15 reps", "Push-ups - 10 reps", "Lunges - 12 reps", "Plank - 30 seconds"],
                cooldown: ["Standing Stretch - 1 minute", "Quad Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Treadmill - 5 minutes", "Dynamic Stretching - 2 minutes"],
                exercise: ["Goblet Squats - 12 reps", "Chest Press - 12 reps", "Lat Pulldown - 12 reps", "Dumbbell Lunges - 10 reps"],
                cooldown: ["Slow Walking - 2 minutes", "Full Body Stretch - 1 minute"]
            }
        },

        "Arms": {
            Home: {
                warmup: ["Arm Circles - 1 minute", "Arm Swings - 1 minute"],
                exercise: ["Push-ups - 12 reps", "Triceps Dips - 10 reps", "Pike Push-ups - 8 reps"],
                cooldown: ["Triceps Stretch - 30 seconds", "Shoulder Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Cardio - 3 minutes", "Arm Swings - 1 minute"],
                exercise: ["Dumbbell Curls - 12 reps", "Triceps Pushdown - 12 reps", "Hammer Curls - 12 reps"],
                cooldown: ["Biceps Stretch - 30 seconds", "Triceps Stretch - 30 seconds"]
            }
        },

        "Chest": {
            Home: {
                warmup: ["Arm Circles - 1 minute", "Push-up Hold - 15 seconds"],
                exercise: ["Push-ups - 12 reps", "Wide Push-ups - 10 reps", "Incline Push-ups - 12 reps"],
                cooldown: ["Chest Stretch - 30 seconds", "Shoulder Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Treadmill - 3 minutes", "Arm Swings - 1 minute"],
                exercise: ["Bench Press - 10 reps", "Incline Dumbbell Press - 10 reps", "Cable Fly - 12 reps"],
                cooldown: ["Chest Stretch - 30 seconds", "Arm Stretch - 30 seconds"]
            }
        },

        "Legs": {
            Home: {
                warmup: ["High Knees - 1 minute", "Leg Swings - 1 minute"],
                exercise: ["Squats - 15 reps", "Reverse Lunges - 12 reps", "Glute Bridges - 15 reps"],
                cooldown: ["Hamstring Stretch - 30 seconds", "Quad Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Stationary Bike - 5 minutes", "Dynamic Leg Stretch - 1 minute"],
                exercise: ["Leg Press - 12 reps", "Dumbbell Lunges - 10 reps", "Leg Curl - 12 reps"],
                cooldown: ["Hamstring Stretch - 30 seconds", "Quad Stretch - 30 seconds"]
            }
        },

        "Abs": {
            Home: {
                warmup: ["Torso Twists - 1 minute", "March in Place - 1 minute"],
                exercise: ["Plank - 30 seconds", "Bicycle Crunches - 15 reps", "Leg Raises - 10 reps"],
                cooldown: ["Cobra Stretch - 30 seconds", "Child's Pose - 30 seconds"]
            },
            Gym: {
                warmup: ["Treadmill - 3 minutes", "Torso Twists - 1 minute"],
                exercise: ["Cable Crunch - 12 reps", "Hanging Knee Raises - 10 reps", "Ab Machine - 12 reps"],
                cooldown: ["Cobra Stretch - 30 seconds", "Child's Pose - 30 seconds"]
            }
        },

        "Back": {
            Home: {
                warmup: ["Cat-Cow Stretch - 1 minute", "Arm Circles - 1 minute"],
                exercise: ["Superman - 12 reps", "Bird Dog - 12 reps", "Reverse Snow Angels - 12 reps"],
                cooldown: ["Child's Pose - 30 seconds", "Back Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Cardio - 3 minutes", "Arm Swings - 1 minute"],
                exercise: ["Lat Pulldown - 12 reps", "Seated Cable Row - 12 reps", "Dumbbell Row - 10 reps"],
                cooldown: ["Lat Stretch - 30 seconds", "Back Stretch - 30 seconds"]
            }
        },

        "Cardio": {
            Home: {
                warmup: ["March in Place - 2 minutes", "Dynamic Stretch - 1 minute"],
                exercise: ["Jumping Jacks - 30 seconds", "High Knees - 30 seconds", "Mountain Climbers - 20 reps"],
                cooldown: ["Slow March - 2 minutes", "Leg Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Treadmill Walk - 5 minutes", "Dynamic Stretch - 1 minute"],
                exercise: ["Treadmill Jog - 5 minutes", "Stationary Bike - 5 minutes", "Elliptical - 5 minutes"],
                cooldown: ["Slow Walk - 2 minutes", "Leg Stretch - 30 seconds"]
            }
        }
    },

    Advanced: {
        "Full Body": {
            Home: {
                warmup: ["Jumping Jacks - 2 minutes", "High Knees - 1 minute"],
                exercise: ["Push-ups - 15 reps", "Jump Squats - 10 reps", "Lunges - 15 reps", "Plank - 45 seconds"],
                cooldown: ["Walking - 2 minutes", "Full Body Stretch - 1 minute"]
            },
            Gym: {
                warmup: ["Treadmill - 5 minutes", "Dynamic Stretch - 2 minutes"],
                exercise: ["Barbell Squats - 10 reps", "Bench Press - 10 reps", "Lat Pulldown - 12 reps", "Dumbbell Lunges - 12 reps"],
                cooldown: ["Slow Walking - 2 minutes", "Full Body Stretch - 1 minute"]
            }
        },

        "Arms": {
            Home: {
                warmup: ["Arm Circles - 1 minute", "Shoulder Rolls - 1 minute"],
                exercise: ["Diamond Push-ups - 10 reps", "Triceps Dips - 12 reps", "Pike Push-ups - 10 reps"],
                cooldown: ["Arm Stretch - 30 seconds", "Shoulder Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Cardio - 3 minutes", "Arm Swings - 1 minute"],
                exercise: ["Dumbbell Curls - 12 reps", "Skull Crushers - 10 reps", "Triceps Pushdown - 12 reps"],
                cooldown: ["Biceps Stretch - 30 seconds", "Triceps Stretch - 30 seconds"]
            }
        },

        "Chest": {
            Home: {
                warmup: ["Arm Swings - 1 minute", "Dynamic Stretch - 1 minute"],
                exercise: ["Push-ups - 20 reps", "Decline Push-ups - 12 reps", "Diamond Push-ups - 10 reps"],
                cooldown: ["Chest Stretch - 30 seconds", "Shoulder Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Treadmill - 5 minutes", "Arm Swings - 1 minute"],
                exercise: ["Bench Press - 10 reps", "Incline Bench Press - 10 reps", "Cable Fly - 12 reps"],
                cooldown: ["Chest Stretch - 30 seconds", "Arm Stretch - 30 seconds"]
            }
        },

        "Legs": {
            Home: {
                warmup: ["High Knees - 1 minute", "Leg Swings - 1 minute"],
                exercise: ["Jump Squats - 12 reps", "Bulgarian Split Squats - 10 reps", "Single-Leg Glute Bridge - 10 reps"],
                cooldown: ["Hamstring Stretch - 30 seconds", "Quad Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Stationary Bike - 5 minutes", "Dynamic Stretch - 1 minute"],
                exercise: ["Squats - 10 reps", "Leg Press - 12 reps", "Romanian Deadlift - 10 reps"],
                cooldown: ["Leg Stretch - 1 minute", "Slow Walking - 2 minutes"]
            }
        },

        "Abs": {
            Home: {
                warmup: ["Torso Twists - 1 minute", "Marching - 1 minute"],
                exercise: ["Plank - 45 seconds", "Bicycle Crunches - 20 reps", "Leg Raises - 15 reps"],
                cooldown: ["Cobra Stretch - 30 seconds", "Child's Pose - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Cardio - 3 minutes", "Torso Twists - 1 minute"],
                exercise: ["Cable Crunch - 15 reps", "Hanging Knee Raises - 12 reps", "Ab Wheel - 8 reps"],
                cooldown: ["Cobra Stretch - 30 seconds", "Child's Pose - 30 seconds"]
            }
        },

        "Back": {
            Home: {
                warmup: ["Cat-Cow Stretch - 1 minute", "Arm Swings - 1 minute"],
                exercise: ["Superman Hold - 30 seconds", "Bird Dog - 15 reps", "Reverse Snow Angels - 15 reps"],
                cooldown: ["Child's Pose - 30 seconds", "Back Stretch - 30 seconds"]
            },
            Gym: {
                warmup: ["Light Cardio - 5 minutes", "Arm Swings - 1 minute"],
                exercise: ["Lat Pulldown - 12 reps", "Barbell Row - 10 reps", "Seated Cable Row - 12 reps"],
                cooldown: ["Lat Stretch - 30 seconds", "Back Stretch - 30 seconds"]
            }
        },

        "Cardio": {
            Home: {
                warmup: ["Jumping Jacks - 2 minutes", "Dynamic Stretch - 1 minute"],
                exercise: ["High Knees - 30 seconds", "Mountain Climbers - 30 seconds", "Burpees - 8 reps"],
                cooldown: ["Slow March - 2 minutes", "Full Body Stretch - 1 minute"]
            },
            Gym: {
                warmup: ["Treadmill Walk - 5 minutes", "Dynamic Stretch - 1 minute"],
                exercise: ["Treadmill Jog - 5 minutes", "Stationary Bike - 5 minutes", "Rowing Machine - 5 minutes"],
                cooldown: ["Slow Walk - 2 minutes", "Leg Stretch - 1 minute"]
            }
        }
    }
};

workouts.Expert = JSON.parse(JSON.stringify(workouts.Advanced));

document.getElementById("recommendBtn").addEventListener("click", function() {

    const level = document.getElementById("level").value;
    const location = document.getElementById("location").value;
    const target = document.getElementById("target").value;

    const result = document.getElementById("recommendationResult");

    const workout = workouts[level][target][location];

    result.innerHTML = `
        <h3>${level} ${target} Workout</h3>

        <p><strong>Workout Location:</strong> ${location}</p>

        <h4>1. Warm-up</h4>
        <ul>
            ${workout.warmup.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h4>2. Main Exercise</h4>
        <ul>
            ${workout.exercise.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <h4>3. Cooldown</h4>
        <ul>
            ${workout.cooldown.map(item => `<li>${item}</li>`).join("")}
        </ul>

        <p>
            <strong>Reminder:</strong>
            Rest between sets and maintain proper exercise form.
        </p>
    `;

});

const minutesInput = document.getElementById("minutes");
const timerDisplay = document.getElementById("timerDisplay");
const timerMessage = document.getElementById("timerMessage");

const startButton = document.getElementById("startTimer");
const pauseButton = document.getElementById("pauseTimer");
const resetButton = document.getElementById("resetTimer");

let timeLeft = 30 * 60;
let timerInterval = null;


function updateTimer() {

    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;

    timerDisplay.textContent =
        String(mins).padStart(2, "0") + ":" +
        String(secs).padStart(2, "0");
}

minutesInput.addEventListener("change", function() {

    let minutes = Number(minutesInput.value);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
        alert("Please enter a duration from 1 to 180 minutes.");
        minutesInput.value = 30;
        minutes = 30;
    }

    if (timerInterval !== null) {
        return;
    }

    timeLeft = minutes * 60;

    timerMessage.textContent = "Workout duration updated.";

    updateTimer();

});

startButton.addEventListener("click", function() {

    if (timerInterval !== null) {
        return;
    }

    if (timeLeft <= 0) {
        timerMessage.textContent = "Please reset the timer first.";
        return;
    }

    timerMessage.textContent = "Your workout is in progress!";

    timerInterval = setInterval(function() {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);
            timerInterval = null;

            timerMessage.textContent =
                "Workout completed! Great job!";

            alert("Congratulations! You completed your workout!");

        }

    }, 1000);

});

pauseButton.addEventListener("click", function() {

    if (timerInterval !== null) {

        clearInterval(timerInterval);
        timerInterval = null;

        timerMessage.textContent = "Workout paused.";

    }

});

resetButton.addEventListener("click", function() {

    clearInterval(timerInterval);
    timerInterval = null;

    let minutes = Number(minutesInput.value);

    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) {
        minutes = 30;
        minutesInput.value = 30;
    }

    timeLeft = minutes * 60;

    updateTimer();

    timerMessage.textContent = "Timer has been reset.";

});

updateTimer();