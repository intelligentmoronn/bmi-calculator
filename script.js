const calcBtn = document.getElementById('calcBtn');
      const output = document.getElementById('output');

      function getCategory(bmi, gender) {
        if (gender === 'Male') {
          if (bmi < 20) return 'Underweight';
          if (bmi < 25) return 'Normal';
          if (bmi < 30) return 'Overweight';
          return 'Obesity';
        } else {
          if (bmi < 19) return 'Underweight';
          if (bmi < 24) return 'Normal';
          if (bmi < 29) return 'Overweight';
          return 'Obesity';
        }
      }

      calcBtn.addEventListener('click', () => {
        const w = parseFloat(document.getElementById('weight').value);
        const hCm = parseFloat(document.getElementById('height').value);
        const gender = document.querySelector('input[name="gender"]:checked')?.value;

        if (!w || !hCm || !gender) {
          alert('Please fill all fields.');
          return;
        }

        const h = hCm / 100;
        const bmi = w / (h * h);
        const bmiRounded = Math.round(bmi * 10) / 10;

        document.getElementById('genderOut').textContent = gender;
        document.getElementById('bmiValue').textContent = bmiRounded;

        const category = getCategory(bmiRounded, gender);
        const bmiCat = document.getElementById('bmiCategory');
        bmiCat.textContent = category;
        bmiCat.className = "fw-semibold";

        if (category === 'Normal') bmiCat.classList.add('text-success');
        else if (category === 'Underweight') bmiCat.classList.add('text-info');
        else if (category === 'Overweight') bmiCat.classList.add('text-warning');
        else bmiCat.classList.add('text-danger');

        output.style.display = 'block';
      });