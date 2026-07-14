// Contact Page Inquiry Builder Controller

document.addEventListener('DOMContentLoaded', () => {
  const steps = document.querySelectorAll('.builder-step-panel');
  const nodes = document.querySelectorAll('.step-node');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnSubmit = document.getElementById('btn-submit');
  const radioCards = document.querySelectorAll('.radio-card');
  const successScreen = document.getElementById('success-screen');
  const builderBody = document.getElementById('builder-form-body');
  
  let currentStep = 0;

  // 1. Radio Cards Selection
  radioCards.forEach(card => {
    card.addEventListener('click', () => {
      // De-select all in current step
      radioCards.forEach(c => c.classList.remove('selected'));
      
      // Select clicked
      card.classList.add('selected');
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  // 2. Step wizard navigation
  function updateWizard() {
    // Toggle active panels
    steps.forEach((step, idx) => {
      if (idx === currentStep) {
        step.classList.add('active');
      } else {
        step.classList.remove('active');
      }
    });

    // Toggle indicators
    nodes.forEach((node, idx) => {
      node.classList.remove('active', 'completed');
      if (idx === currentStep) {
        node.classList.add('active');
      } else if (idx < currentStep) {
        node.classList.add('completed');
      }
    });

    // Toggle button visibilities
    if (currentStep === 0) {
      btnPrev.style.visibility = 'hidden';
    } else {
      btnPrev.style.visibility = 'visible';
    }

    if (currentStep === steps.length - 1) {
      btnNext.style.display = 'none';
      btnSubmit.style.display = 'inline-flex';
    } else {
      btnNext.style.display = 'inline-flex';
      btnSubmit.style.display = 'none';
    }
  }

  // Next click validation
  if (btnNext) {
    btnNext.addEventListener('click', () => {
      if (validateStep(currentStep)) {
        currentStep++;
        updateWizard();
      }
    });
  }

  // Prev click
  if (btnPrev) {
    btnPrev.addEventListener('click', () => {
      if (currentStep > 0) {
        currentStep--;
        updateWizard();
      }
    });
  }

  // Validation function
  function validateStep(stepIdx) {
    if (stepIdx === 0) {
      // Validate project type selected
      const selectedRadio = document.querySelector('input[name="project_type"]:checked');
      if (!selectedRadio) {
        alert('Please select a project type to continue.');
        return false;
      }
      return true;
    }
    
    if (stepIdx === 1) {
      // Validate scale and budget
      const scale = document.getElementById('project-scale').value.trim();
      if (!scale) {
        alert('Please estimate the project scale (e.g., square footage).');
        return false;
      }
      return true;
    }
    
    return true;
  }

  // 3. Submit inquiry
  if (btnSubmit) {
    btnSubmit.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Validate step 3 details
      const name = document.getElementById('client-name').value.trim();
      const email = document.getElementById('client-email').value.trim();
      const phone = document.getElementById('client-phone').value.trim();
      
      if (!name || !email || !phone) {
        alert('Please fill out all contact fields (Name, Email, Phone).');
        return;
      }

      // Collect data and show success screen
      const type = document.querySelector('input[name="project_type"]:checked').value;
      const scale = document.getElementById('project-scale').value;
      const budget = document.getElementById('project-budget').value;

      document.getElementById('summary-type').innerText = type;
      document.getElementById('summary-scale').innerText = scale;
      document.getElementById('summary-budget').innerText = budget;

      // Hide wizard, show success
      builderBody.style.display = 'none';
      successScreen.classList.add('active');
    });
  }

  // Initial load navigation trigger check
  updateWizard();
});
