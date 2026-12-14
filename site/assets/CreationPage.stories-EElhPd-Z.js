import{j as e,r as p}from"./iframe-91xs5pTf.js";import{T as N}from"./index-CpaHItOB.js";import{B as o}from"./button-DZR6tWz4.js";import{I as m}from"./input-CiSASJIT.js";import{T as I}from"./textarea-BMImAu8V.js";import{S as B,F}from"./Text-BLj2vF0o.js";import{C as R,a as D,b as l,c as f,d as O,e as E,f as V}from"./index-DP68DQxK.js";import{C as k}from"./chef-hat-BoxICi-o.js";import{L as S}from"./layers-DKAp5AKx.js";import{U as L}from"./upload-Do74X-Fs.js";import{P as _}from"./plus-C_LfjEHi.js";import{C as U}from"./copy-CLeGy9SU.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DRepeUR1.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-NqfJaTCO.js";import"./x-Cz3mEQCZ.js";import"./createLucideIcon-D4aq0Afk.js";import"./useRender-k9Ws8iiY.js";import"./useRenderElement-DMF2Q5C4.js";import"./search-DKdqAu1B.js";import"./input-DXQfXi9e.js";import"./Input-yRHFjlZN.js";import"./useIsoLayoutEffect-BdUlsmI7.js";import"./useTimeout-puo15w67.js";import"./useOnMount-DaPlvlcM.js";import"./useSetFieldFocused-DITbQJJA.js";import"./useBaseUiId-CUEUsB7D.js";import"./reason-parts-DVCrse32.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-AOuWlG3a.js";import"./floating-BNEmHnI0.js";import"./check-CjXfmwvZ.js";import"./chevron-down-DTVGU743.js";import"./useControlled-CML1ZwKw.js";import"./ListboxSeparator-C3VhvYad.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Cp1Sw8kb.js";import"./useOpenChangeComplete-B6oVjlg2.js";import"./index-COZn_8Aq.js";import"./index-BMJFfxKM.js";import"./useAnimationFrame-C-ipZOnK.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CGTCMmKM.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DOAVR-JX.js";import"./with-selector-q06zRp3H.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BBgZOXbd.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-vWV1JUUv.js";import"./getHighlightReason-BYFK5qB4.js";import"./getPseudoElementBounds-BZ4ZxEve.js";import"./serializeValue-B8e3iXO-.js";import"./filter-FCIiWnhZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-Dd2a4UvH.js";import"./DirectionContext-DQZY7wdQ.js";import"./useTypeahead-DE8dKJ0a.js";import"./CompositeList-_UXL25o-.js";import"./useCompositeListItem-BRGUGjhg.js";import"./useButton-6k004Mdy.js";import"./inertValue-BJDctQdm.js";import"./usePositioner-BcnjToqP.js";import"./useAnchoredPopupScrollLock-QQ8loZTN.js";import"./useInitialLiveRegionTextMutation-CnV0erKt.js";import"./index-B8k91cqS.js";import"./slot-BRBHjsNr.js";import"./Indicator-Cl9pDUaO.js";import"./cn-a2cGjBH1.js";import"./Button-DQYF0Gbz.js";import"./loader-circle-BICq4pjn.js";import"./field-presentation-i7zYg7Bb.js";/* empty css                    */import"./useTranslation-DbX1A_Ik.js";import"./stepper-C4T8Sujf.js";import"./indicator-D5oZYmno.js";import"./text-CypFZSZ1.js";import"./chevron-right-BKrThkMP.js";import"./icon-daX_0rQU.js";import"./circle-alert-DgR32hR1.js";const{expect:r,userEvent:s,within:d}=__STORYBOOK_MODULE_TEST__;function w({workspace:n=!1}){const[t,i]=p.useState("details"),[c,a]=p.useState("single"),[u,C]=p.useState("");return e.jsx(R,{title:"Create a new recipe",icon:k,width:n?"workspace":"form",activeStep:t,onStepChange:i,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!u},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!u}],actions:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"ghost",onClick:()=>{i("details"),C("")},children:"Cancel"}),e.jsx(o,{disabled:!u,onClick:()=>i(t==="details"?"specs":"build"),children:"Continue"})]}),children:n?e.jsx(D,{navigation:e.jsxs(B,{children:[e.jsx(o,{variant:"ghost",children:"Overview"}),e.jsx(o,{variant:"ghost",children:"Dough"}),e.jsx(o,{variant:"ghost",children:"Filling"}),e.jsx(o,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(l,{title:"Dough",icon:k,children:e.jsx(m,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(B,{children:[e.jsxs(F,{wrap:!0,children:[e.jsx(f,{value:"single",selected:c==="single",onSelect:a,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(f,{value:"multi",selected:c==="multi",onSelect:a,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(l,{title:"Recipe details",icon:S,children:e.jsxs(B,{children:[e.jsx(m,{label:"Name",value:u,onChange:H=>C(H.target.value)}),e.jsx(I,{label:"Description"})]})})]}):e.jsx(l,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const jt={title:"Patterns/Creation Page",component:R,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(w,{})},g={play:async({canvasElement:n})=>{const t=d(n),i=d(t.getByRole("navigation",{name:"Creation steps"})),c=i.getByRole("button",{name:"Recipe specs"});r(c).toBeDisabled(),r(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),r(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),r(c).toHaveAttribute("aria-current","step");const a=i.getByRole("button",{name:"Recipe details"});r(a).toHaveAccessibleDescription(/completed/i),await s.click(a),r(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},x={render:()=>e.jsx(w,{workspace:!0})},h={render:()=>e.jsx(w,{})},A=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function P(){const[n,t]=p.useState("enrichment"),[i,c]=p.useState(["Spring"]);return e.jsx(R,{title:"Ingredient import",stepLayout:"scroll",icon:L,iconAppearance:"filled",headingLayout:n==="batch"?"default":"fields",headingContent:n==="batch"?void 0:e.jsx(O,{primary:e.jsx(m,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(N,{label:"Batch tags",value:i,onChange:c,createLabel:a=>"Create "+a,removeLabel:a=>"Remove "+a,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:A,activeStep:n,onStepChange:t,width:"workspace",children:e.jsx(l,{title:A.find(a=>a.id===n)?.title??"",children:n==="batch"&&e.jsx(m,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const b={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(P,{}),play:async({canvasElement:n})=>{const t=d(d(n).getByRole("navigation",{name:"Creation steps"}));await r(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await r(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const i=t.getByRole("button",{name:"Ingredients and documents"});await s.click(i),await r(i).toHaveAttribute("aria-current","step")}},y={render:()=>e.jsx(P,{})};function T(){const[n,t]=p.useState(!0);return e.jsxs(R,{title:"New project",icon:S,iconAppearance:"filled",actions:e.jsx(o,{children:"Create"}),children:[e.jsx(l,{title:"Basic Information",icon:S,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(m,{label:"Name"})}),e.jsxs(l,{title:"Guidelines",icon:S,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(E,{title:"AI instructions",description:"Standing guidance for this project.",open:n,onOpenChange:t,children:e.jsx(D,{heading:e.jsx(m,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(o,{type:"button",children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(o,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(I,{label:"Instruction"})})}),e.jsx(E,{title:"Project Specs",description:"Starting targets for new recipes.",open:!0,onOpenChange:()=>{},children:e.jsx(V,{description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(o,{variant:"outline",children:[e.jsx(_,{"aria-hidden":!0}),"Create new"]}),e.jsxs(o,{variant:"outline",children:[e.jsx(U,{"aria-hidden":!0}),"Copy existing"]})]})})})]})]})}const v={render:()=>e.jsx(T,{}),play:async({canvasElement:n})=>{const t=d(n);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),r(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),r(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients")}},j={render:()=>e.jsx(T,{})};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const steps = within(c.getByRole("navigation", {
      name: "Creation steps"
    }));
    const specs = steps.getByRole("button", {
      name: "Recipe specs"
    });
    expect(specs).toBeDisabled();
    expect(c.getByRole("button", {
      name: "Continue"
    })).toBeDisabled();
    await userEvent.type(c.getByRole("textbox", {
      name: "Name"
    }), "Example recipe");
    await userEvent.click(c.getByRole("button", {
      name: /^Multicomponent recipe/
    }));
    await userEvent.click(c.getByRole("button", {
      name: "Continue"
    }));
    expect(c.getByRole("heading", {
      name: "Recipe specs"
    })).toBeVisible();
    expect(specs).toHaveAttribute("aria-current", "step");
    const details = steps.getByRole("button", {
      name: "Recipe details"
    });
    expect(details).toHaveAccessibleDescription(/completed/i);
    await userEvent.click(details);
    expect(c.getByRole("textbox", {
      name: "Name"
    })).toHaveValue("Example recipe");
  }
}`,...g.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...x.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...h.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  globals: {
    viewport: {
      value: "mobile1",
      isRotated: false
    }
  },
  render: () => <ScrollStepsExample />,
  play: async ({
    canvasElement
  }) => {
    const rail = within(within(canvasElement).getByRole("navigation", {
      name: "Creation steps"
    }));
    await expect(rail.getByRole("button", {
      name: "Enrichment settings"
    })).toHaveAttribute("aria-current", "step");
    await expect(rail.getByRole("button", {
      name: "Ready to ingest"
    })).toBeDisabled();
    const reached = rail.getByRole("button", {
      name: "Ingredients and documents"
    });
    await userEvent.click(reached);
    await expect(reached).toHaveAttribute("aria-current", "step");
  }
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollStepsExample />
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />,
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await userEvent.type(c.getByRole("textbox", {
      name: "Instruction"
    }), "Use approved ingredients");
    await userEvent.click(c.getByRole("button", {
      name: "AI instructions"
    }));
    expect(c.queryByRole("textbox", {
      name: "Instruction"
    })).not.toBeInTheDocument();
    await userEvent.click(c.getByRole("button", {
      name: "AI instructions"
    }));
    expect(c.getByRole("textbox", {
      name: "Instruction"
    })).toHaveValue("Use approved ingredients");
  }
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...j.parameters?.docs?.source}}};const St=["Playground","ComponentWorkspace","FormAnatomy","ScrollableSteps","ScrollableStepsAnatomy","ProjectSetup","ProjectSetupAnatomy"];export{x as ComponentWorkspace,h as FormAnatomy,g as Playground,v as ProjectSetup,j as ProjectSetupAnatomy,b as ScrollableSteps,y as ScrollableStepsAnatomy,St as __namedExportsOrder,jt as default};
