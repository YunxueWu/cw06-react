import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

class App extends Component {
    render() {
        const produce = [
            { name: 'Apple', type: 'Fruit' },
            { name: 'Banana', type: 'Fruit' },
            { name: 'Orange', type: 'Fruit' },
            { name: 'Carrot', type: 'Vegetable' },
            { name: 'Broccoli', type: 'Vegetable' },
            { name: 'Spinach', type: 'Vegetable' }
        ];

        return (
            <div className="App">
                <HelloWorld />
                <Counter />
                <FilteredList items={produce} />
            </div>
        );
    }
}

export default App;