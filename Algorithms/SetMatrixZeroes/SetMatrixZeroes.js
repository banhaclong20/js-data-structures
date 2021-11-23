// 73. Set Matrix Zeroes
// Given an m x n integer matrix matrix, if an element is 0, set its entire row and column to 0's, and return the matrix.
// You must do it in place.

// Example 1:
// Input: matrix = [[1,1,1],[1,0,1],[1,1,1]]
// Output: [[1,0,1],[0,0,0],[1,0,1]]

const setZeroes = matrix => {
  const track = []
    
  // find zeros
  for(var i = 0; i < matrix.length; i++){
    for(var j = 0; j < matrix[0].length; j++){
      if(matrix[i][j] === 0) track.push([i, j])                
    }
  }

  for(var i = 0; i < track.length; i++){
    const [x, y] = track[i]
    
    // update row
    for(var j = 0; j < matrix[0].length; j++){
      matrix[x][j] = 0
    }
    
    // udpate column
    for(var j = 0; j < matrix.length; j++){
      matrix[j][y] = 0
    }

  }
}

// Using Sets 

const setZeroes = matrix => {
  const rowSet = new Set(), colSet = new Set()
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (!matrix[i][j]) {
        rowSet.add(i);
        colSet.add(j);
      };
    }
  }
  for (let i = 0; i < matrix.length; i++) {
    for (let j = 0; j < matrix[i].length; j++) {
      if (rowSet.has(i) || colSet.has(j)) matrix[i][j] = 0
    }
  }
}
