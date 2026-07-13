class CreateTasks < ActiveRecord::Migration[8.1]
  def change
    create_table :tasks do |t|
      t.string :title
      t.text :description
      t.string :status
      t.string :priority
      t.string :kind
      t.date :due_date
      t.references :project, null: false, foreign_key: true
      t.datetime :completed_at

      t.timestamps
    end
  end
end
