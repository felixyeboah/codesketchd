use crate::{Order, Repository};

#[derive(Default)]
pub struct Memory {
    rows: Vec<Order>,
}

impl Repository for Memory {
    fn save(&mut self, order: Order) -> usize {
        self.rows.push(order);
        self.rows.len()
    }

    fn find(&self, id: usize) -> Option<&Order> {
        self.rows.get(id.checked_sub(1)?)
    }
}
