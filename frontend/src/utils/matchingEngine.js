export function generateMatches(donations, requests) {
  const matches = [];

  const urgencyOrder = {
    Critical: 1,
    High: 2,
    Normal: 3,
  };

  const sortedRequests = [...requests].sort((a, b) => {
    return (
      (urgencyOrder[a.urgency] || 4) -
      (urgencyOrder[b.urgency] || 4)
    );
  });

  for (const request of sortedRequests) {
    if (request.status !== "Pending") continue;

    let remainingQuantity = request.quantity;

    for (const donation of donations) {
      if (
        donation.item !== request.item ||
        donation.available <= 0
      ) {
        continue;
      }

      const allocatedQuantity = Math.min(
        donation.available,
        remainingQuantity
      );

      donation.available -= allocatedQuantity;
      remainingQuantity -= allocatedQuantity;

      if (donation.available === 0) {
        donation.status = "Reserved";
      } else if (donation.available < 20) {
        donation.status = "Low Stock";
      }

      matches.push({
        donation,
        request,
        allocatedQuantity,
        urgency: request.urgency,
      });

      if (remainingQuantity === 0) break;
    }

    if (remainingQuantity === 0) {
      request.status = "Fulfilled";
    }
  }

  return matches;
}