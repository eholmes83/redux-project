export const fetchPostRequest = () => {
    return {
        type: 'FETCH_POST_REQUEST'
    }
}

export const fetchPostSuccess = (posts) => {
    return {
        type: 'FETCH_POST_SUCCESS',
        payload: posts
    }
}

export const fetchPostsFailure = (error) => {
    return {
        type: 'FETCH_POST_FAILURE',
        payload: error
    }
}

export const fetchPosts = () => async (dispatch) => {
    // dispatch the fetch posts
    dispatch(fetchPostRequest())
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        const data = await response.json()
        // dispatch fetch success
        dispatch(fetchPostSuccess(data))
    } catch (error) {
        // dispatch fetch failure
        dispatch(fetchPostsFailure(error.message))
    }
}