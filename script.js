document.addEventListener('DOMContentLoaded', () => {
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const parentItem = question.parentElement;
            const content = parentItem.querySelector('.faq-content');
            const toggleIcon = parentItem.querySelector('.toggle-icon');

            // Close all other open FAQ items
            faqQuestions.forEach(otherQuestion => {
                const otherItem = otherQuestion.parentElement;
                if (otherItem !== parentItem && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                    otherItem.querySelector('.faq-content').style.maxHeight = '0';
                    otherItem.querySelector('.toggle-icon').textContent = '+';
                }
            });

            // Toggle the clicked item
            parentItem.classList.toggle('active');
            if (parentItem.classList.contains('active')) {
                // Open the content
                content.style.maxHeight = content.scrollHeight + 'px';
                toggleIcon.textContent = '-';
            } else {
                // Close the content
                content.style.maxHeight = '0';
                toggleIcon.textContent = '+';
            }
        });
    });
});