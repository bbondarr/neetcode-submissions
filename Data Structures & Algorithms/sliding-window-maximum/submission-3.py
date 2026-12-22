class Solution:
    def maxSlidingWindow(self, nums: List[int], k: int) -> List[int]:
        result = []

        i = 0
        j = 0

        # current_window_max = 0

        # while j < len(nums):
        #     current_window_max = max(nums[i : j + 1])

        #     if (j - i + 1 == k):
        #         i += 1
        #         result.append(current_window_max)

        #     j += 1

        current_window_heap = []

        while j < len(nums):
            heapq.heappush(current_window_heap, (-nums[j], j))

            if j >= k - 1:
                while current_window_heap[0][1] <= j - k:
                    heapq.heappop(current_window_heap)

                result.append(-current_window_heap[0][0])

            j += 1

        return result