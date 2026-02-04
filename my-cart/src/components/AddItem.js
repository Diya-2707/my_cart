import React from 'react'

class AddItem extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            productName: "",
            productPrice: 0,
        };
    }
    render() {
        return (
            <form onSubmit={(e) => {
                    e.preventDefault();
                    this.props.addItem(this.state.productName, Number(this.state.productPrice));
                }}>
                <div className='row mb-5' >
                    <div className="mb-3 col-4">
                        <label htmlFor="Input name" className="form-label">
                            Input name
                        </label>
                        <input
                            type="name"
                            className="form-control"
                            id="Input name"
                            aria-describedby="name"
                            name="productName"
                            onChange={(e) => {
                                this.setState({ productName: e.currentTarget.value })
                            }}
                            value={this.state.productName}
                        />

                    </div>
                    <div className="mb-3 col-4">
                        <label htmlFor="price" className="form-label">
                            price
                        </label>
                        <input
                            type="numbers"
                            className="form-control"
                            id="price"
                            name="productPrice"
                            onChange={(e) => {
                                this.setState({ productPrice: Number(e.currentTarget.value) })
                            }}
                            value={this.state.productPrice}
                        />
                    </div>

                    <button type="submit" className="btn btn-primary col-4">
                        Add
                    </button>
                </div>
            </form>
        );
    }
}

export default AddItem;