import{r as d,j as c}from"./iframe-CNrmOxUU.js";/* empty css                      */import{E as u}from"./EquipmentCategoryPicker-O51pj06C.js";import"./preload-helper-PPVm8Dsz.js";import"./input-D0WTQGcE.js";import"./accordion-_PUOocUf.js";import"./useCollapsiblePanel-BLgqIzxM.js";import"./badge-Dkeo1nUP.js";import"./checkbox-CNPoe955.js";import"./minus-BtIINb55.js";import"./label-C0H0vs4m.js";import"./EquipmentSourceBadge-DTR8XCtY.js";import"./tooltip-core-BjtsRrj5.js";import"./globe-CccJqWTF.js";import"./factory-C2NIFkrR.js";import"./button-DCLvV-6D.js";import"./Indicator-Dxr9oOG7.js";import"./loader-circle-CY8Ux3nL.js";function e(i,l,r){const p=r?.brandOwner||r?.model?{id:0,brandOwner:r?.brandOwner??null,model:r?.model??null}:void 0;return{id:i,name:l,definition:r?.definition??null,isBranded:!!r?.brandOwner,detail:p}}const m=[{id:"pt-mixers",name:"Mixers",equipment:[e("eq-1","Jacketed Pot with Agitator",{definition:"Steam- or glycol-jacketed vessel fitted with a motorised agitator for continuous blending.",brandOwner:"Lee Industries",model:"DCB-300"}),e("eq-2","Ribbon Blender",{definition:"Horizontal trough with ribbon agitator for low-shear dry powder mixing.",brandOwner:"Ross"}),e("eq-3","Planetary Mixer")]},{id:"pt-ovens",name:"Ovens",equipment:[e("eq-4","Convection Oven")]},{id:"pt-cookers",name:"Cookers",equipment:[e("eq-5","Steam Kettle")]},{id:"pt-dryers",name:"Dryers",equipment:[e("eq-6","Spray Dryer")]},{id:"pt-homogenizers",name:"Homogenizers",equipment:[e("eq-7","High-Pressure Homogenizer")]},{id:"pt-extruders",name:"Extruders",equipment:[e("eq-8","Twin-Screw Extruder")]},{id:"pt-fermenters",name:"Fermenters",equipment:[e("eq-9","Stirred-Tank Fermenter")]},{id:"pt-separators",name:"Separators",equipment:[e("eq-10","Disk Centrifuge")]},{id:"pt-freezers",name:"Freezers",equipment:[e("eq-11","Blast Freezer")]},{id:"pt-packaging",name:"Packaging",equipment:[e("eq-12","Flow Wrapper")]},{id:"pt-fillers",name:"Fillers",equipment:[e("eq-13","Piston Filler")]},{id:"pt-pasteurizers",name:"Pasteurizers",equipment:[e("eq-14","HTST Pasteurizer")]}];function g(i){const[l,r]=d.useState(i.initialValue??[]);return c.jsx("div",{className:"pf-story-panel-content",children:c.jsx(u,{categories:i.categories,value:l,onChange:p=>r(p),disabled:i.disabled})})}const h={title:"Product examples/Specifications/EquipmentCategoryPicker",id:"specifications-equipmentcategorypicker",component:g,parameters:{layout:"fullscreen"}},t={args:{categories:m,initialValue:["eq-1","eq-2"]}},a={args:{categories:m,initialValue:[]}},n={args:{categories:m,initialValue:["eq-1"],disabled:!0}},o={args:{categories:[],initialValue:[]}},s={args:{categories:m,initialValue:[]},parameters:{viewport:{defaultViewport:"mobile1"}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    categories: SAMPLE_CATEGORIES,
    initialValue: ["eq-1", "eq-2"]
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    categories: SAMPLE_CATEGORIES,
    initialValue: []
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    categories: SAMPLE_CATEGORIES,
    initialValue: ["eq-1"],
    disabled: true
  }
}`,...n.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    categories: [],
    initialValue: []
  }
}`,...o.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    categories: SAMPLE_CATEGORIES,
    initialValue: []
  },
  parameters: {
    viewport: {
      defaultViewport: "mobile1"
    }
  }
}`,...s.parameters?.docs?.source}}};const M=["Default","NoSelection","ReadOnly","EmptyFacilityFilter","MobileViewport"];export{t as Default,o as EmptyFacilityFilter,s as MobileViewport,a as NoSelection,n as ReadOnly,M as __namedExportsOrder,h as default};
