$(document).ready(function () {
    // Menu hamburger mobile
    $(".hambuger").on("click", function () {
        var isOpen = $(".menu").toggleClass("menu--open").hasClass("menu--open");
        $(this).attr("aria-expanded", isOpen);
    });

    // Anteprima caricamento foto sui segnaposto
    $(document).on("change", ".upload-input-hidden", function () {
        var input = this;
        if (input.files && input.files[0]) {
            var reader = new FileReader();
            var $mediaBox = $(input).closest(".card-citta-media");
            reader.onload = function (e) {
                $mediaBox.html('<img src="' + e.target.result + '" alt="Anteprima città">');
            };
            reader.readAsDataURL(input.files[0]);
        }
    });
});