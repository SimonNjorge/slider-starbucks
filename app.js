//carousel is the container holding all
//items and buttons
let next = document.getElementById('next');
let prev = document.getElementById('prev');
let carousel = document.querySelector('.carousel');
let items = document.querySelectorAll('.carousel .item');

//itemCount tells how many items are queued for display
let itemCount = items.length;
console.log(itemCount)

//the active variable holds a number that tells
//which index in the items array is being displayed
let active = 1;
let other_1 = null;
let other_2 = null;

next.onclick = () => {
    carousel.classList.remove('prev');
    carousel.classList.add('next');
    //this creates an endless loop btw the
    //different states
    active = active + 1 >= itemCount ? 0 : active + 1;
    //the position of item other_1 will 
    //always be one unit smaller than the 
    //active item according to the design
    other_1 = active - 1 < 0 ? itemCount - 1 : active - 1;
    //other_2 is one position greater than the active item
    other_2 = active + 1 >= itemCount ? 0 : active + 1;
    changeSlider();
    //clearInterval(intervalId);
}

prev.onclick = () => {
    carousel.classList.remove('next');
    carousel.classList.add('prev');
    //when prev is clicked, the new active position
    //will be the old active position minus one
    //if there are no smaller positions left, we'll set
    //it to the last index(last element); this creates 
    //an endless loop
    active = active - 1 < 0 ? itemCount - 1 : active - 1;
    //since the slider now is moving from left to right, 
    //other_1 and other_2 positions will be arranged as follows:
    other_1 = other_1 - 1 < 0 ? itemCount - 1 : other_1 - 1;
    other_2 = other_2 - 1 < 0 ? itemCount - 1 : other_2 - 1;
    changeSlider()
}

function changeSlider(){
    //1st thing find the slider that is currently activated
    let oldActiveItem = document.querySelector('.carousel .item.active');
    //if it exists cancel its active status
    if(oldActiveItem) oldActiveItem.classList.remove('active');
    //do the same for the other states
    let oldOther_1Item = document.querySelector('.carousel .item.other_1');
    if(oldOther_1Item) oldOther_1Item.classList.remove('other_1');

    let oldOther_2Item = document.querySelector('.carousel .item.other_2');
    if(oldOther_2Item) oldOther_2Item.classList.remove('other_2')
        /* the code above selects all the old states
            and removes them.
         */
        /*
            after running this function the effectNext anime did not run for some of the e
            elments, so we loop through all the items in the code below to help refresh the anime 
            after changing the slider 
        */
    items.forEach(item => {
        //we first set the elements that previously ran the anime
        //to none

        item.querySelector('.image img').style.animation = 'none';
        item.querySelector('.image figcaption').style.animation = 'none';

        //and then immediately after that we set the animation 
        //prop to an empty string to refresh the animation when the new
        //state holders are assigned

        /* 
        note that in javascript when you change the css value on the same object 
        across multiple lines, it only executes the last line.
        which means that the anime prop above will never be set to none 
        unless we add a void line in the middle as shown below
        */
        void item.offsetHeight;

        item.querySelector('.image img').style.animation = '';
        item.querySelector('.image figcaption').style.animation = '';

    })
     /*
     the code below assigns the states to new holders
     after the next effect occurs
    */
    items[active].classList.add('active');
    items[other_1].classList.add('other_1');
    items[other_2].classList.add('other_2');

    clearInterval(autoplay);
    autoplay = setInterval(() => {
        next.click()
    }, 5000);
}

let autoplay = setInterval(() => {
    next.click()
}, 5000);