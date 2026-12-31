
.intro-scene {
    position: relative;
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
    max-width: 400px;
    min-height: 200px;
    margin: 0 auto;
    padding: 0 10px;
}

.intro-sticker {
    width: 120px;
    height: 120px;
    object-fit: contain;
    position: relative;
    z-index: 2;
    animation: runToGirl 2.5s ease-in-out forwards;
}

.girl-picture {
    width: 150px;
    height: 170px;
    object-fit: cover;
    border: 5px solid white;
    border-radius: 20px;
    box-shadow: 0 5px 15px rgba(214, 51, 132, 0.2);
}

@keyframes runToGirl {
    0% {
        transform: translateX(-10px);
    }

    15% {
        transform: translateX(15px);
    }

    30% {
        transform: translateX(35px);
    }

    50% {
        transform: translateX(55px);
    }

    70% {
        transform: translateX(75px);
    }

    85% {
        transform: translateX(90px);
    }

    100% {
        transform: translateX(100px);
    }
}

.intro-sticker.admiring {
    animation: none;
    transform: translateX(100px);
}

.intro-sticker.in-love {
    animation: loveBounce 0.8s ease-in-out infinite alternate;
    transform: translateX(100px);
}

@keyframes loveBounce {
    from {
        transform: translateX(100px) translateY(0) scale(1);
    }

    to {
        transform: translateX(100px) translateY(-12px) scale(1.1);
    }
}
