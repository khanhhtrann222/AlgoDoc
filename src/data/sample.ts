import { Problem } from '../types';

export const SAMPLE_PROBLEMS: Problem[] = [
  {
    id: "prob-1",
    slug: "two-sum",
    title: "Tổng hai số (Two Sum)",
    statement: `Cho một mảng các số nguyên \`nums\` và một số nguyên \`target\`, trả về **chỉ số (indices)** của hai số sao cho tổng của chúng bằng \`target\`.

Bạn có thể giả định rằng mỗi đầu vào sẽ có **chính xác một kết quả**, và bạn không thể sử dụng một phần tử hai lần.

Bạn có thể trả về câu trả lời theo bất kỳ thứ tự nào.

### Dữ liệu vào (Input)

- Dòng 1: Gồm số lượng phần tử của mảng $n$ ($2 \\le n \\le 10^4$) và số nguyên định mức $target$.
- Dòng 2: Mảng $nums$ gồm $n$ số nguyên ($-10^9 \\le nums[i] \\le 10^9$).

### Kết quả (Output)

- In ra chỉ số của hai số phân biệt (chỉ số tính từ $0$).

### Ví dụ

**Input**
\`\`\`
4 9
2 7 11 15
\`\`\`

**Output**
\`\`\`
0 1
\`\`\`

### Ràng buộc

- Mảng luôn có ít nhất 2 phần tử
- $O(n^2)$ sẽ được $50%$ số điểm, để được $100%$ cần thuật toán $O(n)$ hoặc $O(n \\log n)$.
`,
    tags: ["Array", "Hash Table"],
    groups: ["Algorithm", "Beginner"],
    difficulty: "Easy",
    editorial: "Sử dụng Hash Map lưu để thời điểm \`target - nums[i]\` với độ phức tạp $O(n)$.",
    sourceCode: `
#include <iostream>
#include <vector>
#include <unordered_map>

using namespace std;

vector<int> twoSum(vector<int>& nums, int target) {
    unordered_map<int, int> numMap;
    for (int i = 0; i < nums.size(); i++) {
        int complement = target - nums[i];
        if (numMap.find(complement) != numMap.end()) {
            return {numMap[complement], i};
        }
        numMap[nums[i]] = i;
    }
    return {};
}

int main() {
    // Boilerplate setup...
    return 0;
}
`,
    createdAt: Date.now() - 1000000,
    updatedAt: Date.now() - 1000000,
  },
  {
    id: "prob-2",
    slug: "shortest-path",
    title: "Đường đi ngắn nhất (Dijkstra)",
    statement: `Cho đồ thị có hướng gồm $V$ đỉnh và $E$ cạnh có trọng số không âm. Tìm đường đi ngắn nhất từ đỉnh nguồn $S$ tới mọi đỉnh trên đồ thị.

Gọi $d[u]$ là độ dài đường đi ngắn nhất từ $S$ tới $u$. In ra $d[1], d[2], \\dots, d[V]$.

Công thức thường gặp:
$$ d[v] = \\min_{(u, v) \\in E} \\{ d[u] + w(u, v) \\} $$

### Ví dụ
**Input**
\`\`\`
4 4 1
1 2 24
1 4 20
3 1 3
4 3 12
\`\`\`

**Output**
\`\`\`
0 24 32 20
\`\`\`
`,
    tags: ["Graph", "Shortest Path"],
    groups: ["HSG12", "Chuyên đề Đồ thị"],
    difficulty: "Medium",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  }
];
