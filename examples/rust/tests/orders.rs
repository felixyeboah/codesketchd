use cafe::{Repository, memory::Memory, place};

#[test]
fn saves_a_receipt() {
    let mut repo = Memory::default();
    let id = place(&mut repo, 2, 250);
    let order = repo.find(id).expect("missing receipt");
    assert_eq!(order.total, 500);
}

#[test]
fn missing_order() {
    let repo = Memory::default();
    assert!(repo.find(1).is_none());
}
