import React from 'react';
import LetterWorld3D from '../components/LetterWorld3D';
import RegionalLetterWorld3D from '../components/RegionalLetterWorld3D';
import NumberWorld3D from '../components/NumberWorld3D';
import ShapeWorld3D from '../components/ShapeWorld3D';
import ColorSplash3D from '../components/ColorSplash3D';
import PuzzleRoom3D from '../components/PuzzleRoom3D';
import CalendarWorld3D from '../components/CalendarWorld3D';
import KidsCalendar from '../components/KidsCalendar';
import ClimateAdventure from '../components/ClimateAdventure';
import CozyCampArt from '../components/CozyCampArt';
import SpaceWordSearch from '../components/SpaceWordSearch';
import FruitFizz from '../components/FruitFizz';
import SpaceClock from '../components/SpaceClock';
import GorillaTracing from '../components/GorillaTracing';
import ForestSpelling from '../components/ForestSpelling';
import SkyMathAddition from '../components/SkyMathAddition';
import StoryTime from '../components/StoryTime';
export const getModuleData = (language = 'en') => {
    const data = {
        'letters': {
            title: 'Magic Letters',
            lessons: [
                { id: 1, title: 'A', letterVal: 'A', color: '#EF4444', details: 'The first letter of the alphabet. A magical vowel!', examples: 'Apple, Astronaut, Ant', type: 'interactive', status: 'current' },
                { id: 2, title: 'B', letterVal: 'B', color: '#F59E0B', details: 'A bouncy, beautiful consonant.', examples: 'Ball, Bear, Balloon', type: 'interactive', status: 'current' },
                { id: 3, title: 'C', letterVal: 'C', color: '#10B981', details: 'A cool, curved consonant.', examples: 'Cat, Car, Cake', type: 'interactive', status: 'current' },
                { id: 4, title: 'D', letterVal: 'D', color: '#3B82F6', details: 'A delightful, dashing consonant.', examples: 'Dog, Dinosaur, Drum', type: 'interactive', status: 'current' },
                { id: 5, title: 'E', letterVal: 'E', color: '#8B5CF6', details: 'An excellent, energetic vowel.', examples: 'Elephant, Egg, Engine', type: 'interactive', status: 'current' },
                { id: 6, title: 'F', letterVal: 'F', color: '#EC4899', details: 'A fantastic, fun consonant.', examples: 'Fish, Frog, Flower', type: 'interactive', status: 'current' },
                { id: 7, title: 'G', letterVal: 'G', color: '#14B8A6', details: 'A great, glorious consonant.', examples: 'Giraffe, Guitar, Grapes', type: 'interactive', status: 'current' },
                { id: 8, title: 'H', letterVal: 'H', color: '#EAB308', details: 'A happy, hopping consonant.', examples: 'Hat, Horse, House', type: 'interactive', status: 'current' },
                { id: 9, title: 'I', letterVal: 'I', color: '#EF4444', details: 'An incredible, interesting vowel.', examples: 'Ice Cream, Igloo, Island', type: 'interactive', status: 'current' },
                { id: 10, title: 'J', letterVal: 'J', color: '#F59E0B', details: 'A joyful, jumping consonant.', examples: 'Juice, Jellyfish, Jacket', type: 'interactive', status: 'current' },
                { id: 11, title: 'K', letterVal: 'K', color: '#10B981', details: 'A kind, kicking consonant.', examples: 'Kangaroo, Kite, Key', type: 'interactive', status: 'current' },
                { id: 12, title: 'L', letterVal: 'L', color: '#3B82F6', details: 'A lovely, leaping consonant.', examples: 'Lion, Lemon, Leaf', type: 'interactive', status: 'current' },
                { id: 13, title: 'M', letterVal: 'M', color: '#8B5CF6', details: 'A marvelous, moving consonant.', examples: 'Monkey, Moon, Mouse', type: 'interactive', status: 'current' },
                { id: 14, title: 'N', letterVal: 'N', color: '#EC4899', details: 'A neat, nice consonant.', examples: 'Nest, Nose, Nut', type: 'interactive', status: 'current' },
                { id: 15, title: 'O', letterVal: 'O', color: '#14B8A6', details: 'An outstanding, open vowel.', examples: 'Owl, Orange, Octopus', type: 'interactive', status: 'current' },
                { id: 16, title: 'P', letterVal: 'P', color: '#EAB308', details: 'A playful, popping consonant.', examples: 'Penguin, Pencil, Pig', type: 'interactive', status: 'current' },
                { id: 17, title: 'Q', letterVal: 'Q', color: '#EF4444', details: 'A quiet, quick consonant.', examples: 'Queen, Quilt, Quail', type: 'interactive', status: 'current' },
                { id: 18, title: 'R', letterVal: 'R', color: '#F59E0B', details: 'A roaring, running consonant.', examples: 'Rabbit, Rainbow, Ring', type: 'interactive', status: 'current' },
                { id: 19, title: 'S', letterVal: 'S', color: '#10B981', details: 'A slithering, silent consonant.', examples: 'Sun, Snake, Star', type: 'interactive', status: 'current' },
                { id: 20, title: 'T', letterVal: 'T', color: '#3B82F6', details: 'A tall, tapping consonant.', examples: 'Tiger, Tree, Turtle', type: 'interactive', status: 'current' },
                { id: 21, title: 'U', letterVal: 'U', color: '#8B5CF6', details: 'An unique, upward vowel.', examples: 'Umbrella, Unicorn, Up', type: 'interactive', status: 'current' },
                { id: 22, title: 'V', letterVal: 'V', color: '#EC4899', details: 'A vibrant, very consonant.', examples: 'Van, Violin, Vase', type: 'interactive', status: 'current' },
                { id: 23, title: 'W', letterVal: 'W', color: '#14B8A6', details: 'A wonderful, wild consonant.', examples: 'Whale, Watermelon, Window', type: 'interactive', status: 'current' },
                { id: 24, title: 'X', letterVal: 'X', color: '#EAB308', details: 'An exciting, extra consonant.', examples: 'X-ray, Xylophone, Fox', type: 'interactive', status: 'current' },
                { id: 25, title: 'Y', letterVal: 'Y', color: '#EF4444', details: 'A yellow, yawning consonant.', examples: 'Yak, Yellow, Yogurt', type: 'interactive', status: 'current' },
                { id: 26, title: 'Z', letterVal: 'Z', color: '#F59E0B', details: 'A zippy, zigzag consonant.', examples: 'Zebra, Zoo, Zipper', type: 'interactive', status: 'current' },
                { id: 'exam', title: 'Chapter Exam', type: 'quiz', status: 'current' }
            ],
            interactive: (activeLetter, isFullscreen) => <LetterWorld3D activeLetter={activeLetter} isFullscreen={isFullscreen} />,
            quizData: [
                { question: "Which letter comes after 'A'?", options: ["C", "B", "D", "E"], correctAnswer: 1 },
                { question: "What is the first letter of 'Apple'?", options: ["P", "L", "A", "E"], correctAnswer: 2 },
                { question: "Which one is a vowel?", options: ["B", "C", "D", "E"], correctAnswer: 3 },
            ]
        },
        'numbers': {
            title: 'Counting Stars',
            lessons: [
                { id: 0, title: '0', numberVal: '0', color: '#9E9E9E', details: 'Zero means nothing at all! An empty basket, a clear sky.', examples: '0 Apples means eating them all', type: 'interactive', isMath: false, status: 'current' },
                { id: 1, title: '1', numberVal: '1', color: '#a1887f', details: 'A single, unique item.', examples: '1 Giraffe, 1 Sun, 1 Nose', type: 'interactive', isMath: false, status: 'current' },
                { id: 2, title: '2', numberVal: '2', color: '#81c784', details: 'A pair! Meaning you have two of something.', examples: '2 Roosters, 2 Eyes, 2 Shoes', type: 'interactive', isMath: false, status: 'current' },
                { id: 3, title: '3', numberVal: '3', color: '#f06292', details: 'A trio! Meaning three things together.', examples: '3 Bunnies, 3 Wheels on a Tricycle', type: 'interactive', isMath: false, status: 'current' },
                { id: 4, title: '4', numberVal: '4', color: '#ff8a65', details: 'A quartet! Meaning four things together.', examples: '4 Foxes, 4 Legs on a Dog', type: 'interactive', isMath: false, status: 'current' },
                { id: 5, title: '5', numberVal: '5', color: '#ffd54f', details: 'A handful! Meaning five things together.', examples: '5 Ducks, 5 Fingers on a Hand', type: 'interactive', isMath: false, status: 'current' },
                { id: 6, title: '6', numberVal: '6', color: '#4db6ac', details: 'A half-dozen! Meaning six things.', examples: '6 Snakes, 6 Legs on an Insect', type: 'interactive', isMath: false, status: 'current' },
                { id: 7, title: '7', numberVal: '7', color: '#4fc3f7', details: 'A lucky number! Meaning seven things.', examples: '7 Crocodiles, 7 Days in a Week', type: 'interactive', isMath: false, status: 'current' },
                { id: 8, title: '8', numberVal: '8', color: '#ffb74d', details: 'An octagon! Meaning eight things.', examples: '8 Cats, 8 Legs on a Spider', type: 'interactive', isMath: false, status: 'current' },
                { id: 9, title: '9', numberVal: '9', color: '#8d6e63', details: 'Almost ten! Meaning nine things.', examples: '9 Monkeys, 9 Planets', type: 'interactive', isMath: false, status: 'current' },
                { id: 10, title: 'Addition', numberVal: '+', color: '#EF4444', details: 'Addition means putting things together!', examples: '1 + 2 = 3', type: 'interactive', isMath: true, status: 'current' },
                { id: 11, title: 'Subtraction', numberVal: '-', color: '#F59E0B', details: 'Subtraction means taking things away!', examples: '3 - 1 = 2', type: 'interactive', isMath: true, status: 'current' },
                { id: 12, title: 'Multiplication', numberVal: '×', color: '#10B981', details: 'Multiplication is adding the same number multiple times!', examples: '2 × 2 = 4', type: 'interactive', isMath: true, status: 'current' },
                { id: 13, title: 'Division', numberVal: '÷', color: '#8B5CF6', details: 'Division is sharing things equally!', examples: '4 ÷ 2 = 2', type: 'interactive', isMath: true, status: 'current' },
                { id: 'exam', title: 'Chapter Exam', type: 'quiz', status: 'current' }
            ],
            interactive: (activeNumber, isFullscreen) => <NumberWorld3D activeNumber={activeNumber} isFullscreen={isFullscreen} />,
            quizData: [
                { question: "What is 1 + 1?", options: ["1", "2", "3", "4"], correctAnswer: 1 },
                { question: "Which number comes after 5?", options: ["4", "6", "7", "8"], correctAnswer: 1 },
            ]
        },
        'shapes': {
            title: 'Shape World',
            lessons: [
                { id: 1, title: 'Circle', shapeType: 'circle', color: '#EF4444', details: 'A completely round flat shape with no straight edges or corners.', examples: 'Coin, Pizza, Plate, Clock', type: 'shape', status: 'current' },
                { id: 2, title: 'Square', shapeType: 'square', color: '#EAB308', details: 'A flat shape with four equal sides and four square corners.', examples: 'Window, Chessboard, Slice of Bread', type: 'shape', status: 'current' },
                { id: 3, title: 'Rectangle', shapeType: 'rectangle', color: '#3B82F6', details: 'A shape with four straight sides and four right angles. Opposite sides are equal.', examples: 'Door, Book, Phone, TV', type: 'shape', status: 'current' },
                { id: 4, title: 'Sphere', shapeType: 'sphere', color: '#10B981', details: 'A perfectly round 3D object, like a ball.', examples: 'Basketball, Globe, Marble', type: 'shape', status: 'current' },
                { id: 5, title: 'Cube', shapeType: 'box', color: '#F59E0B', details: 'A 3D box where all six sides are squares of the same size.', examples: 'Ice Cube, Dice, Cardboard Box', type: 'shape', status: 'current' },
                { id: 6, title: 'Cylinder', shapeType: 'cylinder', color: '#EC4899', details: 'A 3D shape with two circular ends and a curved surface.', examples: 'Soda Can, Battery, Pipe', type: 'shape', status: 'current' },
                { id: 7, title: 'Cone', shapeType: 'cone', color: '#8B5CF6', details: 'A 3D shape with a circular base that narrows to a point.', examples: 'Ice Cream Cone, Traffic Cone, Party Hat', type: 'shape', status: 'current' },
                { id: 8, title: 'Torus', shapeType: 'torus', color: '#14B8A6', details: 'A 3D shape that looks like a ring or a donut.', examples: 'Donut, Inner Tube, Ring', type: 'shape', status: 'current' },
                { id: 9, title: 'Pyramid', shapeType: 'pyramid', color: '#F97316', details: 'A 3D shape with a polygon base and flat triangular faces connecting to a tip.', examples: 'Egyptian Pyramids, Tent, Roof', type: 'shape', status: 'current' },
                { id: 'exam', title: 'Chapter Exam', type: 'quiz', status: 'current' }
            ],
            interactive: (activeShape, isFullscreen) => <ShapeWorld3D activeShape={activeShape} isFullscreen={isFullscreen} />,
            quizData: [
                { question: "Which shape looks like a ball?", options: ["Circle", "Sphere", "Cube", "Cone"], correctAnswer: 1 },
                { question: "A soda can is an example of which shape?", options: ["Cube", "Cylinder", "Torus", "Pyramid"], correctAnswer: 1 }
            ]
        },
        'colors': {
            title: 'Color Splash',
            lessons: [
                { id: 1, title: 'Red', colorValue: '#EF4444', details: 'A bright, warm color of passion and energy.', examples: 'Apple, Strawberry, Fire Engine', type: 'interactive', status: 'current' },
                { id: 2, title: 'Orange', colorValue: '#F97316', details: 'A cheerful color mixing red and yellow.', examples: 'Orange (Fruit), Pumpkin, Tiger', type: 'interactive', status: 'current' },
                { id: 3, title: 'Yellow', colorValue: '#EAB308', details: 'The color of sunshine and happiness.', examples: 'Sun, Lemon, Sunflower, Banana', type: 'interactive', status: 'current' },
                { id: 4, title: 'Green', colorValue: '#22C55E', details: 'The color of nature, leaves, and grass.', examples: 'Grass, Frog, Leaf, Emerald', type: 'interactive', status: 'current' },
                { id: 5, title: 'Blue', colorValue: '#3B82F6', details: 'The calming color of the sky and ocean.', examples: 'Sky, Ocean, Blueberries', type: 'interactive', status: 'current' },
                { id: 6, title: 'Purple', colorValue: '#A855F7', details: 'A royal and magical color.', examples: 'Grapes, Eggplant, Lavender', type: 'interactive', status: 'current' },
                { id: 7, title: 'Pink', colorValue: '#EC4899', details: 'A sweet, playful color.', examples: 'Flamingo, Cotton Candy, Pig', type: 'interactive', status: 'current' },
                { id: 8, title: 'Brown', colorValue: '#8B5CF6', details: 'An earthy, warm color.', examples: 'Bear, Chocolate, Tree Trunk', type: 'interactive', status: 'current' },
                { id: 9, title: 'Black', colorValue: '#1F2937', details: 'The darkest color, like the night sky.', examples: 'Crow, Coal, Panther', type: 'interactive', status: 'current' },
                { id: 10, title: 'White', colorValue: '#F9FAFB', details: 'The lightest color, pure and clean.', examples: 'Snow, Cloud, Polar Bear', type: 'interactive', status: 'current' },
                { id: 'exam', title: 'Chapter Exam', type: 'quiz', status: 'current' }
            ],
            interactive: (activeColor, isFullscreen) => <ColorSplash3D activeColor={activeColor} isFullscreen={isFullscreen} />,
            quizData: [
                { question: "What color is the sky?", options: ["Red", "Green", "Blue", "Yellow"], correctAnswer: 2 },
                { question: "Mixing red and yellow makes?", options: ["Purple", "Green", "Orange", "Pink"], correctAnswer: 2 }
            ]
        },
        'regional_letters': {
            title: 'Regional Letters',
            lessons: [
                // Malayalam
                { id: 'ml_a', title: 'അ', letterVal: 'അ', color: '#EF4444', details: 'Malayalam Vowel - A', examples: 'അമ്മ (Amma - Mother)', type: 'interactive', status: 'current' },
                { id: 'ml_aa', title: 'ആ', letterVal: 'ആ', color: '#F59E0B', details: 'Malayalam Vowel - Aa', examples: 'ആന (Aana - Elephant)', type: 'interactive', status: 'current' },
                { id: 'ml_i', title: 'ഇ', letterVal: 'ഇ', color: '#10B981', details: 'Malayalam Vowel - I', examples: 'ഇല (Ila - Leaf)', type: 'interactive', status: 'current' },
                { id: 'ml_ii', title: 'ഈ', letterVal: 'ഈ', color: '#3B82F6', details: 'Malayalam Vowel - Ii', examples: 'ഈച്ച (Eecha - Fly)', type: 'interactive', status: 'current' },
                { id: 'ml_u', title: 'ഉ', letterVal: 'ഉ', color: '#8B5CF6', details: 'Malayalam Vowel - U', examples: 'ഉറുമ്പ് (Urumbu - Ant)', type: 'interactive', status: 'current' },
                { id: 'ml_uu', title: 'ഊ', letterVal: 'ഊ', color: '#EC4899', details: 'Malayalam Vowel - Uu', examples: 'ഊഞ്ഞാൽ (Oonjal - Swing)', type: 'interactive', status: 'current' },
                { id: 'ml_r', title: 'ഋ', letterVal: 'ഋ', color: '#14B8A6', details: 'Malayalam Vowel - R', examples: 'ഋഷി (Rishi - Sage)', type: 'interactive', status: 'current' },
                { id: 'ml_e', title: 'എ', letterVal: 'എ', color: '#EAB308', details: 'Malayalam Vowel - E', examples: 'എലി (Eli - Rat)', type: 'interactive', status: 'current' },
                { id: 'ml_ee', title: 'ഏ', letterVal: 'ഏ', color: '#EF4444', details: 'Malayalam Vowel - Ee', examples: 'ഏണി (Eani - Ladder)', type: 'interactive', status: 'current' },
                { id: 'ml_ai', title: 'ഐ', letterVal: 'ഐ', color: '#F59E0B', details: 'Malayalam Vowel - Ai', examples: 'ഐസ് (Ice)', type: 'interactive', status: 'current' },
                { id: 'ml_o', title: 'ഒ', letterVal: 'ഒ', color: '#10B981', details: 'Malayalam Vowel - O', examples: 'ഒട്ടകം (Ottakam - Camel)', type: 'interactive', status: 'current' },
                { id: 'ml_oo', title: 'ഓ', letterVal: 'ഓ', color: '#3B82F6', details: 'Malayalam Vowel - Oo', examples: 'ഓടക്കുഴൽ (Odakkuzhal - Flute)', type: 'interactive', status: 'current' },
                { id: 'ml_au', title: 'ഔ', letterVal: 'ഔ', color: '#8B5CF6', details: 'Malayalam Vowel - Au', examples: 'ഔഷധം (Aushadham - Medicine)', type: 'interactive', status: 'current' },
                { id: 'ml_am', title: 'അം', letterVal: 'അം', color: '#EC4899', details: 'Malayalam Vowel - Am', examples: 'അമ്പിളി (Ambili - Moon)', type: 'interactive', status: 'current' },
                { id: 'ml_ah', title: 'അഃ', letterVal: 'അഃ', color: '#14B8A6', details: 'Malayalam Vowel - Ah', examples: 'ദുഃഖം (Dukham - Sorrow)', type: 'interactive', status: 'current' },
                
                // Tamil
                { id: 'ta_a', title: 'அ', letterVal: 'அ', color: '#EF4444', details: 'Tamil Vowel - A', examples: 'அம்மா (Amma - Mother)', type: 'interactive', status: 'current' },
                { id: 'ta_aa', title: 'ஆ', letterVal: 'ஆ', color: '#F59E0B', details: 'Tamil Vowel - Aa', examples: 'ஆடு (Aadu - Goat)', type: 'interactive', status: 'current' },
                { id: 'ta_i', title: 'இ', letterVal: 'இ', color: '#10B981', details: 'Tamil Vowel - I', examples: 'இலை (Ilai - Leaf)', type: 'interactive', status: 'current' },
                { id: 'ta_ii', title: 'ஈ', letterVal: 'ஈ', color: '#3B82F6', details: 'Tamil Vowel - Ii', examples: 'ஈ (Ee - Fly)', type: 'interactive', status: 'current' },
                { id: 'ta_u', title: 'உ', letterVal: 'உ', color: '#8B5CF6', details: 'Tamil Vowel - U', examples: 'உலக்கை (Ulakkai - Pestle)', type: 'interactive', status: 'current' },
                { id: 'ta_uu', title: 'ஊ', letterVal: 'ஊ', color: '#EC4899', details: 'Tamil Vowel - Uu', examples: 'ஊஞ்சல் (Oonjal - Swing)', type: 'interactive', status: 'current' },
                { id: 'ta_e', title: 'எ', letterVal: 'எ', color: '#14B8A6', details: 'Tamil Vowel - E', examples: 'எலி (Eli - Rat)', type: 'interactive', status: 'current' },
                { id: 'ta_ee', title: 'ஏ', letterVal: 'ஏ', color: '#EAB308', details: 'Tamil Vowel - Ee', examples: 'ஏணி (Eani - Ladder)', type: 'interactive', status: 'current' },
                { id: 'ta_ai', title: 'ஐ', letterVal: 'ஐ', color: '#EF4444', details: 'Tamil Vowel - Ai', examples: 'ஐந்து (Ainthu - Five)', type: 'interactive', status: 'current' },
                { id: 'ta_o', title: 'ஒ', letterVal: 'ஒ', color: '#F59E0B', details: 'Tamil Vowel - O', examples: 'ஒட்டകം (Ottakam - Camel)', type: 'interactive', status: 'current' },
                { id: 'ta_oo', title: 'ஓ', letterVal: 'ஓ', color: '#10B981', details: 'Tamil Vowel - Oo', examples: 'ஓடம் (Odam - Boat)', type: 'interactive', status: 'current' },
                { id: 'ta_au', title: 'ஔ', letterVal: 'ஔ', color: '#3B82F6', details: 'Tamil Vowel - Au', examples: 'ஔவையார் (Avvaiyar)', type: 'interactive', status: 'current' },
                
                { id: 'exam', title: 'Chapter Exam', type: 'quiz', status: 'current' }
            ],
            interactive: (activeLetter, isFullscreen) => <RegionalLetterWorld3D activeLetter={activeLetter} isFullscreen={isFullscreen} />,
            quizData: [
                { question: "Which is a Malayalam letter?", options: ["A", "B", "അ", "C"], correctAnswer: 2 },
                { question: "What is the meaning of 'അമ്മ'?", options: ["Father", "Mother", "Brother", "Sister"], correctAnswer: 1 },
            ]
        },
        'calendar': {
            title: 'Magic Calendar',
            lessons: [
                { id: 'interactive_cal', title: 'Interactive Calendar', type: 'interactive', details: 'A real big calendar for kids!', color: '#38bdf8', status: 'current' }
            ],
            interactive: (activeLesson, isFullscreen) => <KidsCalendar isFullscreen={isFullscreen} />,
            quizData: []
        },
        'calendar_3d': {
            title: '3D Calendar World',
            lessons: [
                { id: 'jan', title: 'January', calendarType: 'month', monthIndex: 0, colorValue: '#60A5FA', details: 'The first month of the year. It is often very cold!', examples: 'Snowmen, Hot Cocoa', type: 'interactive', status: 'current' },
                { id: 'feb', title: 'February', calendarType: 'month', monthIndex: 1, colorValue: '#F472B6', details: 'The shortest month! A time for love and friendship.', examples: 'Hearts, Valentines', type: 'interactive', status: 'current' },
                { id: 'mar', title: 'March', calendarType: 'month', monthIndex: 2, colorValue: '#34D399', details: 'Spring begins! Flowers start to bloom.', examples: 'Kites, Green Grass', type: 'interactive', status: 'current' },
                { id: 'apr', title: 'April', calendarType: 'month', monthIndex: 3, colorValue: '#FBBF24', details: 'April showers bring May flowers.', examples: 'Rainboots, Umbrellas', type: 'interactive', status: 'current' },
                { id: 'may', title: 'May', calendarType: 'month', monthIndex: 4, colorValue: '#A78BFA', details: 'Flowers are everywhere!', examples: 'Butterflies, Gardens', type: 'interactive', status: 'current' },
                { id: 'jun', title: 'June', calendarType: 'month', monthIndex: 5, colorValue: '#F87171', details: 'Summer is here! School is out.', examples: 'Beaches, Ice Cream', type: 'interactive', status: 'current' },
                { id: 'jul', title: 'July', calendarType: 'month', monthIndex: 6, colorValue: '#38BDF8', details: 'Very hot weather. A great time to swim.', examples: 'Swimming pools, Fireworks', type: 'interactive', status: 'current' },
                { id: 'aug', title: 'August', calendarType: 'month', monthIndex: 7, colorValue: '#FB923C', details: 'The last full month of summer.', examples: 'Camping, Sunflowers', type: 'interactive', status: 'current' },
                { id: 'sep', title: 'September', calendarType: 'month', monthIndex: 8, colorValue: '#FCD34D', details: 'Fall begins! Leaves start to change color.', examples: 'Apples, School Buses', type: 'interactive', status: 'current' },
                { id: 'oct', title: 'October', calendarType: 'month', monthIndex: 9, colorValue: '#F97316', details: 'Halloween time! Lots of pumpkins.', examples: 'Pumpkins, Costumes', type: 'interactive', status: 'current' },
                { id: 'nov', title: 'November', calendarType: 'month', monthIndex: 10, colorValue: '#B45309', details: 'Thanksgiving time. It gets chilly.', examples: 'Turkeys, Fall Leaves', type: 'interactive', status: 'current' },
                { id: 'dec', title: 'December', calendarType: 'month', monthIndex: 11, colorValue: '#EF4444', details: 'The last month of the year! Holidays are here.', examples: 'Presents, Snow', type: 'interactive', status: 'current' },
                { id: 'mon', title: 'Monday', calendarType: 'day', colorValue: '#F59E0B', details: 'The first day of the school week!', examples: 'Starting fresh', type: 'interactive', status: 'current' },
                { id: 'tue', title: 'Tuesday', calendarType: 'day', colorValue: '#10B981', details: 'The second day of the school week.', examples: 'Taco Tuesday', type: 'interactive', status: 'current' },
                { id: 'wed', title: 'Wednesday', calendarType: 'day', colorValue: '#3B82F6', details: 'Hump day! Middle of the week.', examples: 'Halfway there', type: 'interactive', status: 'current' },
                { id: 'thu', title: 'Thursday', calendarType: 'day', colorValue: '#8B5CF6', details: 'Almost Friday!', examples: 'Getting ready for the weekend', type: 'interactive', status: 'current' },
                { id: 'fri', title: 'Friday', calendarType: 'day', colorValue: '#EC4899', details: 'The last day of the school week!', examples: 'Pizza night, Fun', type: 'interactive', status: 'current' },
                { id: 'sat', title: 'Saturday', calendarType: 'day', colorValue: '#14B8A6', details: 'Weekend is here! Time to play.', examples: 'Cartoons, Parks', type: 'interactive', status: 'current' },
                { id: 'sun', title: 'Sunday', calendarType: 'day', colorValue: '#EF4444', details: 'A day of rest before Monday comes again.', examples: 'Family time, Rest', type: 'interactive', status: 'current' },
                { id: 'exam', title: 'Chapter Exam', type: 'quiz', status: 'current' }
            ],
            interactive: (activeCal, isFullscreen) => <CalendarWorld3D activeCal={activeCal} isFullscreen={isFullscreen} />,
            quizData: [
                { question: "Which month comes after January?", options: ["March", "February", "April", "May"], correctAnswer: 1 },
                { question: "How many days are in a week?", options: ["5", "6", "7", "8"], correctAnswer: 2 }
            ]
        },
        // ... more modules
        'cozy_camp': {
            title: 'Cozy Camp Art',
            lessons: [
                { id: 'art_1', title: 'Campfire Painting', type: 'interactive', status: 'current' },
                { id: 'art_2', title: 'Mountain Scene', type: 'interactive', status: 'current' },
                { id: 'art_3', title: 'Forest Friends', type: 'interactive', status: 'current' },
                { id: 'art_4', title: 'Starry Night', type: 'interactive', status: 'current' },
                { id: 'art_5', title: 'Sunny River', type: 'interactive', status: 'current' },
                { id: 'art_6', title: 'Picnic Time', type: 'interactive', status: 'current' },
                { id: 'art_7', title: 'Tree House', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <CozyCampArt activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'space_words': {
            title: 'Space Words',
            lessons: [
                { id: 'search_1', title: 'Level 1: MARCH', type: 'interactive', status: 'current' },
                { id: 'search_2', title: 'Level 2: PLANET', type: 'interactive', status: 'current' },
                { id: 'search_3', title: 'Level 3: ROCKET', type: 'interactive', status: 'current' },
                { id: 'search_4', title: 'Level 4: STARS', type: 'interactive', status: 'current' },
                { id: 'search_5', title: 'Level 5: MOON', type: 'interactive', status: 'current' },
                { id: 'search_6', title: 'Level 6: COMET', type: 'interactive', status: 'current' },
                { id: 'search_7', title: 'Level 7: GALAXY', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <SpaceWordSearch activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'fruit_fizz': {
            title: 'Fruit Fizz',
            lessons: [
                { id: 'add_1', title: '3 + 2', type: 'interactive', status: 'current' },
                { id: 'add_2', title: '1 + 4', type: 'interactive', status: 'current' },
                { id: 'add_3', title: '2 + 2', type: 'interactive', status: 'current' },
                { id: 'add_4', title: '4 + 3', type: 'interactive', status: 'current' },
                { id: 'add_5', title: '5 + 1', type: 'interactive', status: 'current' },
                { id: 'add_6', title: '2 + 5', type: 'interactive', status: 'current' },
                { id: 'add_7', title: '3 + 4', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <FruitFizz activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'space_clock': {
            title: 'Space Clock',
            lessons: [
                { id: 'time_1', title: '3:00', type: 'interactive', status: 'current' },
                { id: 'time_2', title: '6:00', type: 'interactive', status: 'current' },
                { id: 'time_3', title: '9:00', type: 'interactive', status: 'current' },
                { id: 'time_4', title: '12:00', type: 'interactive', status: 'current' },
                { id: 'time_5', title: '1:30', type: 'interactive', status: 'current' },
                { id: 'time_6', title: '4:30', type: 'interactive', status: 'current' },
                { id: 'time_7', title: '8:30', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <SpaceClock activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'gorilla_tracing': {
            title: 'Jungle Tracing',
            lessons: [
                { id: 'trace_g', title: 'Trace G', type: 'interactive', status: 'current' },
                { id: 'trace_h', title: 'Trace H', type: 'interactive', status: 'current' },
                { id: 'trace_i', title: 'Trace I', type: 'interactive', status: 'current' },
                { id: 'trace_j', title: 'Trace J', type: 'interactive', status: 'current' },
                { id: 'trace_k', title: 'Trace K', type: 'interactive', status: 'current' },
                { id: 'trace_l', title: 'Trace L', type: 'interactive', status: 'current' },
                { id: 'trace_m', title: 'Trace M', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <GorillaTracing activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'forest_spelling': {
            title: 'Forest Spelling',
            lessons: [
                { id: 'spell_dog', title: 'Spell Dog', type: 'interactive', status: 'current' },
                { id: 'spell_cat', title: 'Spell Cat', type: 'interactive', status: 'current' },
                { id: 'spell_bat', title: 'Spell Bat', type: 'interactive', status: 'current' },
                { id: 'spell_fox', title: 'Spell Fox', type: 'interactive', status: 'current' },
                { id: 'spell_pig', title: 'Spell Pig', type: 'interactive', status: 'current' },
                { id: 'spell_cow', title: 'Spell Cow', type: 'interactive', status: 'current' },
                { id: 'spell_ant', title: 'Spell Ant', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <ForestSpelling activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'sky_math': {
            title: 'Sky Math',
            lessons: [
                { id: 'vert_1', title: '15 + 20', type: 'interactive', status: 'current' },
                { id: 'vert_2', title: '10 + 12', type: 'interactive', status: 'current' },
                { id: 'vert_3', title: '22 + 11', type: 'interactive', status: 'current' },
                { id: 'vert_4', title: '30 + 15', type: 'interactive', status: 'current' },
                { id: 'vert_5', title: '45 + 10', type: 'interactive', status: 'current' },
                { id: 'vert_6', title: '25 + 14', type: 'interactive', status: 'current' },
                { id: 'vert_7', title: '18 + 21', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <SkyMathAddition activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        },
        'story_time': {
            title: 'Story Time',
            lessons: [
                { id: 'story_1', title: 'Chapter 1: The Jungle', type: 'interactive', status: 'current' },
                { id: 'story_2', title: 'Chapter 2: The Ocean', type: 'interactive', status: 'current' },
                { id: 'story_3', title: 'Chapter 3: The Mountain', type: 'interactive', status: 'current' },
                { id: 'story_4', title: 'Chapter 4: The Desert', type: 'interactive', status: 'current' },
                { id: 'story_5', title: 'Chapter 5: The Cave', type: 'interactive', status: 'current' },
                { id: 'story_6', title: 'Chapter 6: The River', type: 'interactive', status: 'current' },
                { id: 'story_7', title: 'Chapter 7: Going Home', type: 'interactive', status: 'current' }
            ],
            interactive: (active, isFullscreen) => <StoryTime activeLesson={active} isFullscreen={isFullscreen} />,
            quizData: []
        }
    };
    
    // Add missing modules from the original data if not yet translated
    const originalModules = ['colors', 'logic', 'climate'];
    originalModules.forEach(mod => {
        if (!data[mod]) {
            // Placeholder or full copy from original data
            data[mod] = { title: mod.charAt(0).toUpperCase() + mod.slice(1), lessons: [], quizData: [] };
        }
    });

    return data;
};
