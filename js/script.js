document.addEventListener('DOMContentLoaded', function () {
	
    // Mobile Menu
    const toggleButton = document.querySelector('.navbar__mobile-menu-toggle');
	const mobileMenu = document.querySelector('.navbar__mobile-menu-items');

	toggleButton.addEventListener('click', function () {
		mobileMenu.classList.toggle('active');
	});

    // Video Modal
    const modal = document.querySelector('#videoModal');
    const videoButton = document.querySelector('.preview__video-button');
    const closeButton = document.querySelector('.modal__close-button');
    const videoPlayer = document.getElementById('videoPlayer');

    // Open modal when clicked
    videoButton.addEventListener('click', function() {
        // Show modal
        modal.style.display = 'block';

        // Replace the src attribute with the video URL
        videoPlayer.src = 'https://www.youtube.com/embed/8sXRyHI3bLw'
    });
    // Close modal when close button is clicked
    closeButton.addEventListener('click', function() {
        modal.style.display = 'none';
        videoPlayer.src = ''; // Stop the video
    });
    // Close modal when clicking outside the modal content
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
            videoPlayer.src = '';
        }
    })
});

window.addEventListener('scroll', function () {
	
    // Navigation Bar Scroll Effect
    const navbar = this.document.querySelector('.navbar');
	if (this.window.scrollY > 0) {
		navbar.classList.add('navbar--scroll');
	} else {
		navbar.classList.remove('navbar--scroll');
	}


});
