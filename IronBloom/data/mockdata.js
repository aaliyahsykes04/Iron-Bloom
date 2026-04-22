export const WORKOUT_CATEGORIES = [
    {
        id: "cat1",
        title: 'Arms',
            groups: [
                {
                id: 'g1',
                name: 'Biceps',
                exercises: [
                    {id: 'ex1', name: 'Concertation Curl', sets: 3, reps: 12},
                    {id: 'ex2', name: 'Hammer Curl', sets: 3, reps: 12},
                    {id: 'ex3', name: 'EZ Bar (Wide Grip)', sets: 3, reps: 12},
                    {id: 'ex4', name: 'EZ Bar (Narrow Grip)', sets: 3, reps: 12},
                    {id: 'ex5', name: 'Preacher Curl', sets: 3, reps: 12},
                    {id: 'ex6', name: 'Chin Up', sets: 3, reps: 8},
                    {id: 'ex7', name: 'Incline Dumbell Curl', sets: 3, reps: 12},
                    {id: 'ex8', name: 'Cable Curl', sets: 3, reps: 12},
                    {id: 'ex9', name: 'Incline Curl', sets: 3, reps: 12}
                ]
            },
            {
                id: 'g2',
                name: 'Triceps',
                exercises: [
                    {id: 'ex10', name: 'Straight Bar Extenstions', sets: 3, reps: 12},
                    {id: 'ex11', name: 'Seated Dumbell Tricep Extensions', sets: 3, reps: 12},
                    {id: 'ex12', name: 'Lying Dumbbell Tricep Extensions', sets: 3, reps: 12},
                    {id: 'ex13', name: 'Skull Crusher', sets: 3, reps: 12},
                    {id: 'ex14', name: 'Floor Press', sets: 3, reps: 12},
                    {id: 'ex15', name: 'Tricept Dip', sets: 3, reps: 12},
                    {id: 'ex16', name: 'Close Grip Bench Press', sets: 3, reps: 12},
                    {id: 'ex17', name: 'Reverse Grip Cable Extentions', sets: 3, reps: 12},
                    {id: 'ex18', name: 'Overhead Tricept Extensions', sets: 3, reps: 12}
                ]
         
            },
            {
                id: 'g3_shoulders', // renamed slightly to avoid duplicate ID
                name: 'Shoulders',
                exercises: [
                    {id: 'ex19', name: 'Dumbbell Lateral Raises', sets: 3, reps: 12},
                    {id: 'ex20', name: 'Barbell Overhead Press', sets: 3, reps: 12},
                    {id: 'ex21', name: 'Dumbell Reverse Fly', sets: 3, reps: 12},
                    {id: 'ex22', name: 'Seated Dumbell Press', sets: 3, reps: 12},
                    {id: 'ex23', name: 'Seated Arnold Press', sets: 3, reps: 12},
                    {id: 'ex24', name: 'Cable Face Pulls', sets: 3, reps: 12},
                    {id: 'ex25', name: 'Weighted Plate Front Raises', sets: 3, reps: 12}
                ]
            }
        ]
    },
    {
        id: "cat2",
        title: "Legs",
        groups: [
            {
                id: 'g3',
                name: 'Quads and Calves',
                exercises: [
                    { id: "ex26", name: 'Goblet Squats', sets: 4, reps: 8},
                    { id: "ex27", name: 'Dumbell Lunge', sets: 4, reps: 8},
                    { id: "ex28", name: "Leg Extensions", sets: 4, reps: 8},
                    { id: "ex29", name: "Dumbell Step Ups", sets: 4, reps: 8},
                    { id: "ex30", name: "Split Squat", sets: 4, reps: 8},
                    { id: "ex31", name: "Hack Squat", sets: 4, reps: 8},
                    { id: "ex32", name: "Calf Raises", sets: 4, reps: 8}
                ]
            },
            {
                id: 'g4',
                name: 'Glutes',
                exercises: [
                    { id: "ex33", name: "Barbell Hip Trust", sets: 4, reps: 8},
                    { id: "ex34", name: "Frog Pumps", sets: 4, reps: 8},
                    { id: "ex35", name: "Barbell Back Squat", sets: 4, reps: 8},
                    { id: "ex36", name: "Donkey Kicks", sets: 4, reps: 8},
                    { id: "ex37", name: "Fire Hydrants", sets: 4, reps: 8},
                    { id: "ex38", name: "Walking Lunge", sets: 4, reps: 8},
                    { id: "ex39", name: "Curtsy Lunge", sets: 4, reps: 8},
                    { id: "ex40", name: "Deadlifts", sets: 4, reps: 8},
                    { id: "ex41", name: "Russian Deadlifts", sets: 4, reps: 8}
                ]
            }
        ]
    },
    {
        id: "cat3",
        title: "Core",
        groups: [
            {
                id: "g4_core", // unique ID
                name: "Core",
                exercises: [
                    { id: "ex42", name: "Leg Raises", sets: 3, reps: "12-15" },
                    { id: "ex43", name: "Weighted Crunch", sets: 3, reps: "12-15" },
                    { id: "ex44", name: "Sit Up", sets: 3, reps: "12-15" },
                    { id: "ex45", name: "Plank", sets: 3, reps: "12-15" },
                    { id: "ex46", name: "Cable Crunch", sets: 3, reps: "12-15" },
                    { id: "ex47", name: "Ball Crunch", sets: 3, reps: "12-15" },
                    { id: "ex48", name: "Extend to Tuck", sets: 3, reps: "12-15" },
                    { id: "ex49", name: "Shoulder Taps", sets: 3, reps: "12-15" },
                    { id: "ex50", name: "DeadBugs", sets: 3, reps: "12-15" }
                ]
            }
        ]
    },
    {
        id: "cat4",
        title: "Back",
        groups: [
            {
                id: "g5",
                name: "Back",
                exercises: [ 
                    { id: "ex51", name: "BentOver Rows", sets: 4, reps: 8},
                    { id: "ex52", name: "Seated Calble Row", sets: 4, reps: 8},
                    { id: "ex53", name: "Renegade Row", sets: 4, reps: 8},
                    { id: "ex54", name: "Pull Up", sets: 4, reps: 8},
                    { id: "ex55", name: "Lat PullDown", sets: 4, reps: 8},
                    { id: "ex56", name: "Upright Barbell Row", sets: 4, reps: 8},
                    { id: "ex57", name: "One Arm Dumbell Row", sets: 4, reps: 8},
                    { id: "ex58", name: "Cable Pulldown", sets: 4, reps: 8}
                ]
            }
        ]
    },
    {
        id: "cat5",
        title: "Chest",
        groups: [
            {
                id: "g6",
                name: "Chest",
                exercises: [ 
                    { id: "ex59", name: "Dumbell Bench Press", sets: 4, reps: 8},
                    { id: "ex60", name: "Chest Dip", sets: 4, reps: 8},
                    { id: "ex61", name: "Dumbell Fly", sets: 4, reps: 8},
                    { id: "ex62", name: "Cable Fly", sets: 4, reps: 8},
                    { id: "ex63", name: "Push Ups", sets: 4, reps: 8}
                ]
            }
        ]
    }
];

export const goals = [
    {id: '1', label: 'Lose Weight'},
    {id: '2', label: 'Build Strength'},
    {id: '3', label: 'Improve Mobility'},
    {id: '4', label: 'Boost Energy'},
    {id: '5', label: 'Build Consistency'}
];