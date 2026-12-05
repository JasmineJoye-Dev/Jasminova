import React, { Component } from 'react'
import FlowerItems from './FlowerItems'
// import InfiniteScroll from "react-infinite-scroll-component";

export default class Flowerrr extends Component {
  render() {
    return (
     <div className="container my-3">
            {/* <h1 className="text-center" style={{ margin: "30px 0px" }}>NewsApp - Top {this.FirstLetterCapitalize(this.props.category)} Headlines</h1> */}
            {/* {this.state.loading && (<h3 className="loading-Bar">Loading...</h3>)} */}
            {/* <InfiniteScroll dataLength={this.state.article.length} next={this.fetchMoreData} hasMore={this.state.article.length !== this.state.totalResults} loader={<h3 className="loading-Bar">Loading...</h3>}> */}
                <div className='row mx-3'>
                    {this.state.article.map((element) => {
                        return <div className="col-md-4 my-3" key={element.id}>
                            <FlowerItems imageUrl={element.image_url}  author={element.author} source={element.scientific_name}/> 
                            {/* newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} /> */}
                        </div>
                    })}
                </div>
            {/* </InfiniteScroll> */}

        </div>
    )
  }
}


