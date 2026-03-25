import styled from 'styled-components';

export const StyledHeader = styled.header`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  margin-bottom: 20px;

  h2 {
    color: #555;
    font-size: 24px;
    margin: 0;
  }

  span {
    color: #333;
    font-size: 16px;
    font-weight: bold;
    margin-top: 5px;
  }
`;