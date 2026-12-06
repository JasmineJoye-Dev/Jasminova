import React, { Component,} from 'react'
import FlowerItems from './FlowerItems'
// import InfiniteScroll from "react-infinite-scroll-component";


export default class Flowerrr extends Component {
    constructor(props) {
        super(props);
        this.state = {
            article: [],
            loading: true,
            page: 1,
            totalResults: 0
        }
        // document.title = `${this.FirstLetterCapitalize(this.props.category)} - NewsApp`;

    }
    async componentDidMount() {
       let url = `https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json`
        let data = await fetch(url);
        let response = await data.json()
        // console.log(response.length)
        this.setState({ article: response, totalResults: this.state.article.length, loading: false })
    }
   
    render() {
          let currentproduct=this.state.article.slice(0,6);
        return (
            <div className="container my-3">
                 {/* <h1 className="text-center" style={{ margin: "30px 0px" }}>NewsApp - Top {this.FirstLetterCapitalize(this.props.category)} Headlines</h1>  */}
                 {/* {this.state.loading && (<h3 className="loading-Bar">Loading...</h3>)}  */}
                 {/* <InfiniteScroll dataLength={this.state.article.length} next={this.fetchMoreData} hasMore={this.state.article.length !== this.state.totalResults} loader={<h3 className="loading-Bar">Loading...</h3>} > */}
                 <div className='row mx-3'>
                    {currentproduct.map((element) => {
                        return <div className="col-md-4 my-3" key={element.id}>
                            <FlowerItems imageUrl={element.image} source={element.name} />
                            {/* // newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />  */}
                        </div>
                 })}
              </div> 
               {/* </InfiniteScroll>  */}

          </div>
        )
    }
}


