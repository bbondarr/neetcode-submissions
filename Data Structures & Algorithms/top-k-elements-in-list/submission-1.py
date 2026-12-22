import heapq

class Solution:
    def topKFrequent(self, nums: List[int], k: int) -> List[int]:
        frequencies = {}

        for i in range(len(nums)):
            num = nums[i]
            frequencies[num] = 1 if not num in frequencies.keys() else frequencies[num] + 1


        freq_heap = []
        
        for num, freq in frequencies.items():
            heapq.heappush(freq_heap, (freq, num))

            if len(freq_heap) > k:
                heapq.heappop(freq_heap)

        return [num for freq, num in freq_heap]