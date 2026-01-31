 const Rectangle = function(width, height) {
    this.width = width;
    this.height = height;

    // Method to check if it's a square
    this.isSquare = function() {
      return this.width === this.height;
    };
  };

  // Prototype method to calculate area
  Rectangle.prototype.area = function() {
    return this.width * this.height;
  };

  // UI Logic
  const widthInput = document.getElementById('width');
  const heightInput = document.getElementById('height');
  const button = document.getElementById('calculateBtn');
  const resultDiv = document.getElementById('result');

  button.addEventListener('click', () => {
    const width = Number(widthInput.value);
    const height = Number(heightInput.value);

    if (isNaN(width) || isNaN(height) || width <= 0 || height <= 0) {
      resultDiv.innerHTML = `
        <div class="col-md-6">
          <div class="alert alert-danger text-center">Please enter valid positive numbers for width and height.</div>
        </div>
      `;
      return;
    }

    const rect = new Rectangle(width, height);

    resultDiv.innerHTML = `
      <div class="col-md-6">
        <div class="card shadow-sm">
          <div class="card-body text-center">
            <h5 class="card-title">Rectangle Details</h5>
            <p class="card-text">Width: <strong>${rect.width}</strong></p>
            <p class="card-text">Height: <strong>${rect.height}</strong></p>
            <p class="card-text">Area: <strong>${rect.area()}</strong></p>
            <p class="card-text">Is Square? <strong>${rect.isSquare() ? "Yes" : "No"}</strong></p>
          </div>
        </div>
      </div>
    `;
  });