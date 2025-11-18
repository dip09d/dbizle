
"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";

const SearchSelect = ({ list, onSelectDone }) => {
    const [dropdownIsOpen, setDropdownIsOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [searchKeyword, setSearchKeyword] = useState("");
    const [debouncedKeyword, setDebouncedKeyword] = useState("");
    const inputRef = useRef(null);
    const dropdownRef = useRef(null);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedKeyword(searchKeyword);
        }, 300);
        return () => clearTimeout(handler);
    }, [searchKeyword]);

    useEffect(() => {
        if (dropdownIsOpen && inputRef.current) {
            inputRef.current.focus();
        }
    }, [dropdownIsOpen]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setDropdownIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    const filteredList = useMemo(() => {
        const safeList = list || [];
        if (!searchKeyword) return safeList;
        return safeList.filter((item) =>
            item.item_name.toLowerCase().includes(searchKeyword.toLowerCase())
        );
    }, [searchKeyword, list]);

    const handleToggleDropdown = (e) => {
        if (!dropdownIsOpen) {
            setDropdownIsOpen(true);
        } else {
            if (e.target.dataset.dropdown !== 'dropdown') return;
            setDropdownIsOpen(!dropdownIsOpen);
        }
    }

    const handleSelect = (item) => {
        setSelectedItem(item);
        setDropdownIsOpen(false);
        if (onSelectDone) {
            onSelectDone(item);
        }
        setSearchKeyword("")
    };



    return (
        <div
            ref={dropdownRef}
            data-dropdown="dropdown"
            className={`btn-group bootstrap-select ${dropdownIsOpen ? "open" : ""}`}
            onClick={(e) => handleToggleDropdown(e)}
        >
            <button
                type="button"
                className="btn dropdown-toggle btn-default"
                data-toggle="dropdown"
                role="button"
                data-id="location"
                title={selectedItem?.item_name || "Select"}
                aria-expanded={dropdownIsOpen}
            >
                <span className="filter-option pull-left">
                    {selectedItem?.item_name || "Select"}
                </span>
                &nbsp;
                <span className="bs-caret">
                    <span className="caret"></span>
                </span>
            </button>

            <div
                className="dropdown-menu open"
                role="combobox"
                style={{ maxHeight: "257px", overflow: "hidden" }}
            >
                <div className="bs-searchbox">
                    <input
                        ref={inputRef}
                        type="text"
                        className="form-control"
                        autoComplete="off"
                        role="textbox"
                        aria-label="Search"
                        placeholder="Search..."
                        value={searchKeyword}
                        onChange={(e) => setSearchKeyword(e.target.value)}
                    />
                </div>

                <ul
                    className="dropdown-menu inner"
                    role="listbox"
                    aria-expanded="true"
                    style={{ maxHeight: "217px", overflowY: "auto" }}
                >
                    {filteredList?.length > 0 ? (
                        filteredList?.map((item, i) => (
                            <li
                                data-original-index={i}
                                key={i}
                                onClick={() => handleSelect(item)}
                                className={selectedItem?.item_id == item.item_id ? 'selected active' : ''}
                            >
                                <a
                                    tabIndex="0"
                                    role="option"
                                    aria-disabled="false"
                                    aria-selected={selectedItem === item}
                                >
                                    <span className="text">{item.item_name}</span>
                                    <span className="glyphicon glyphicon-ok check-mark"></span>
                                </a>
                            </li>
                        ))
                    ) : (
                        <li>
                            <span className="text text-muted">No results found</span>
                        </li>
                    )}
                </ul>
            </div>
        </div>
    );
};

export default SearchSelect;