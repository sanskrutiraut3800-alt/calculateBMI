function calculateBMI() {
    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);
    const result = document.getElementById('result');
    const personImage = document.getElementById('personImage');

    if (weight <= 0 || height <= 0 || isNaN(weight) || isNaN(height)) {
        result.innerHTML = "<p>Please enter valid weight and height!</p>";
        result.style.backgroundColor = "#ff6b6b";
        result.style.color = "white";
        result.classList.add('show');
        personImage.style.display = "none";
        return;
    }

    const bmi = weight / (height * height);
    const bmiValue = bmi.toFixed(1);
    let category = "";
    let color = "";
    let description = "";
    let dos = "";
    let donts = "";
    let imagePath = "";

    if (bmi < 18.5) {
        category = "Underweight";
        color = "#ffd93d";
        description = "You are below the healthy weight range. This may increase health risks.";
        dos = "• Eat nutrient-rich foods<br>• Increase calorie intake gradually<br>• Exercise to build muscle mass<br>• Consult a nutritionist";
        donts = "• Don't skip meals<br>• Don't rely on junk food for calories<br>• Don't ignore health check-ups";
        imagePath = "images/under.png";
    } else if (bmi >= 18.5 && bmi <= 24.9) {
        category = "Normal Weight";
        color = "#6bcf7f";
        description = "Great! You are in the healthy weight range. Keep up the good work!";
        dos = "• Maintain balanced diet<br>• Exercise regularly<br>• Stay hydrated<br>• Get adequate sleep";
        donts = "• Don't become inactive<br>• Don't skip regular health check-ups<br>• Don't neglect nutrition";
        imagePath = "images/normal.png";
    } else if (bmi >= 25 && bmi <= 29.9) {
        category = "Overweight";
        color = "#ffab73";
        description = "You are above the healthy weight range. Consider making lifestyle changes.";
        dos = "• Increase physical activity<br>• Eat more vegetables and fruits<br>• Control portion sizes<br>• Drink plenty of water";
        donts = "• Don't crash diet<br>• Don't skip breakfast<br>• Don't eat late at night<br>• Don't consume sugary drinks";
        imagePath = "images/over.png";
    } else {
        category = "Obese";
        color = "#ff6b6b";
        description = "You are significantly above the healthy weight range. Medical consultation recommended.";
        dos = "• Consult a doctor immediately<br>• Start with light exercise<br>• Follow a proper diet plan<br>• Monitor your health regularly";
        donts = "• Don't ignore health warnings<br>• Don't try extreme diets<br>• Don't avoid physical activity<br>• Don't delay medical help";
        imagePath = "images/obese.png";
    }

    personImage.src = imagePath;
    personImage.style.display = "block";

    result.innerHTML = `
        <img id="personImage" src="${imagePath}" alt="${category}">
        <h2>Your BMI: ${bmiValue}</h2>
        <h3>Category: ${category}</h3>
        <p>${description}</p>
        <div class="advice">
            <h4>DO's:</h4>
            <p>${dos}</p>
            <h4>DON'Ts:</h4>
            <p>${donts}</p>
        </div>
    `;
    result.style.backgroundColor = color;
    result.style.color = "white";
    result.classList.add('show');
}