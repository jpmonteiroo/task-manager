class CreateTaskEvents < ActiveRecord::Migration[8.1]
  def change
    create_table :task_events do |t|
      t.string :event_type
      t.json :metadata, default: {}
      t.references :task, null: false, foreign_key: true

      t.timestamps
    end
  end
end
