import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

class FilteredList extends Component {
    constructor(props) {
        super(props);
        this.state = {
            search: '',
            type: 'All'
        };
    }

    onSearch = event => {
        this.setState({ search: event.target.value });
    };

    onSelectType = eventKey => {
        this.setState({ type: eventKey });
    };

    filterItem = item => {
        const matchesSearch = item.name
            .toLowerCase()
            .includes(this.state.search.trim().toLowerCase());

        const matchesType =
            this.state.type === 'All' || item.type === this.state.type;

        return matchesSearch && matchesType;
    };

    render() {
        const items = this.props.items || [];
        const filteredItems = items.filter(this.filterItem);

        return (
            <div className="filtered-list">
                <input
                    type="text"
                    placeholder="Search"
                    value={this.state.search}
                    onChange={this.onSearch}
                />
                <DropdownButton
                    id="produce-type-dropdown"
                    title={this.state.type === 'Vegetable' ? 'Vegetables' : this.state.type}
                    onSelect={this.onSelectType}
                >
                    <MenuItem eventKey="All">All</MenuItem>
                    <MenuItem eventKey="Fruit">Fruit</MenuItem>
                    <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                </DropdownButton>
                <List items={filteredItems} />
            </div>
        );
    }
}

export default FilteredList;