   let count = 0;

        function addChai() {
            count++;
            updateDisplay();
        }

        function removeChai() {
            if (count > 0) {
                count--;
            }
            updateDisplay();
        }

        function updateDisplay() {
            document.getElementById('counter').innerHTML = count;
        }