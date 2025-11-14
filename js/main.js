document.addEventListener('DOMContentLoaded', () => {
    const checkSolutionBtn = document.getElementById('check-solution');
    if (checkSolutionBtn) {
        checkSolutionBtn.addEventListener('click', () => {
            const galleryContainer = document.querySelector('.gallery-container');
            const body = document.querySelector('body');

            if (galleryContainer) {
                const style = window.getComputedStyle(galleryContainer);
                const gridTemplateAreas = style.gridTemplateAreas;

                // This is the expected value for a 768px or wider screen.
                const expectedAreas = '"item1 item1 item2 item3" "item4 item5 item5 item3" "item6 item7 item8 item9"';

                // Normalize strings for comparison by removing extra whitespace and quotes
                const normalize = (str) => str.replace(/["\s]/g, '');

                const solutionCorrect = normalize(gridTemplateAreas) === normalize(expectedAreas);

                let itemsCorrect = true;
                for (let i = 1; i <= 9; i++) {
                    const item = document.querySelector(`.item${i}`);
                    if (item) {
                        const itemStyle = window.getComputedStyle(item);
                        // grid-area can be complex, just check if it starts with the item name
                        if (!itemStyle.gridArea.startsWith(`item${i}`)) {
                            itemsCorrect = false;
                            break;
                        }
                    } else {
                        // If an item is missing, it's incorrect
                        itemsCorrect = false;
                        break;
                    }
                }

                if (window.innerWidth >= 768 && solutionCorrect && itemsCorrect) {
                    body.classList.add('congrats');
                    setTimeout(() => {
                        body.classList.remove('congrats');
                    }, 5000); // Remove the animation class after 5 seconds
                } else if (window.innerWidth < 768) {
                    alert('Please test on a screen at least 768px wide to check the solution.');
                }
                else {
                    alert('Not quite right. Keep trying!');
                }
            }
        });
    }
});
