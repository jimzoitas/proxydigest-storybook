import{j as e,r as p}from"./iframe-QA_uH5ti.js";import{T as O}from"./index-D1G4bFCF.js";import{B as i}from"./button-DQ8xzdai.js";import{I as m}from"./input-B_q9Kprq.js";import{T as P}from"./textarea-BQlp0yLf.js";import{S as w,F as V}from"./Text-Bz4Y3dDj.js";import{C as f,a as T,b as l,c as A,d as L,e as I,f as _}from"./index-1SMSSWad.js";import{C as D}from"./chef-hat-Dx-l2zJh.js";import{L as B}from"./layers-BdAvzrvY.js";import{U as M}from"./upload-DgnGXcek.js";import{P as U}from"./plus-B88UlV5V.js";import{C as q}from"./copy-Czw5milf.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DgqzfiHA.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-BccnM5nn.js";import"./x-BcJGO_P2.js";import"./createLucideIcon-C3HJnK86.js";import"./useRender-B9h78jZw.js";import"./useRenderElement-KWb7kbHj.js";import"./search-C0kouf-6.js";import"./input-NhKpET84.js";import"./Input-CqzUEMsO.js";import"./useIsoLayoutEffect-B6jtr4uM.js";import"./useTimeout-DIFyUuCx.js";import"./useOnMount-Dfaujq5s.js";import"./useSetFieldFocused-CY8OZwrU.js";import"./useBaseUiId-DnBRXq-4.js";import"./reason-parts-CXwUG9Zh.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-OZqZjjIl.js";import"./floating-BNEmHnI0.js";import"./check-CmlKEwEa.js";import"./chevron-down-BaPaiYgq.js";import"./useControlled-CRbIzgmT.js";import"./ListboxSeparator-CFwPIYXq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Dy9eYE6r.js";import"./useOpenChangeComplete-GLU7WWyb.js";import"./index-DcivGqGb.js";import"./index-BRi4IfvX.js";import"./useAnimationFrame-D2VCA1Sk.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-VZOlHBrS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DYEKQTXb.js";import"./with-selector-b5ioj3Le.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Cy4aUdn6.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DJtOfgo9.js";import"./getHighlightReason-DvO4DSaL.js";import"./getPseudoElementBounds-BuAUCDBY.js";import"./serializeValue-B8e3iXO-.js";import"./filter-M-glWZzZ.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-wPoPcz80.js";import"./DirectionContext-DTKz_Co1.js";import"./useTypeahead-o6FdcJGJ.js";import"./CompositeList-C0WEFUbG.js";import"./useCompositeListItem-DXvQnxqu.js";import"./useButton-DULcxPk2.js";import"./inertValue-CnLGZ1Vx.js";import"./usePositioner-C17let4o.js";import"./useAnchoredPopupScrollLock-Bb_Vv-OH.js";import"./useInitialLiveRegionTextMutation-Bi0Lp44H.js";import"./index-B8k91cqS.js";import"./slot-DYSZR-Ac.js";import"./Indicator-kJl1uhdE.js";import"./cn-a2cGjBH1.js";import"./Button-BM318uSE.js";import"./loader-circle-DdaUUCN2.js";import"./field-presentation-Bf7xjK0k.js";/* empty css                    */import"./useTranslation-CZ6qJK-w.js";import"./page-header-surface-DEq2UNdl.js";import"./stepper-cNz0PL5z.js";import"./indicator-C3XXVhw_.js";import"./text-Bv80NlY2.js";import"./chevron-right-DivspyGD.js";import"./icon-BCi2Cww5.js";import"./circle-alert-BZ4_XGYu.js";const{expect:o,userEvent:s,within:u}=__STORYBOOK_MODULE_TEST__;function C({workspace:n=!1}){const[t,a]=p.useState("details"),[c,r]=p.useState("single"),[g,k]=p.useState("");return e.jsx(f,{title:"Create a new recipe",icon:D,width:n?"workspace":"form",activeStep:t,onStepChange:a,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!g},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!g}],actions:e.jsxs(e.Fragment,{children:[e.jsx(i,{variant:"ghost",onClick:()=>{a("details"),k("")},children:"Cancel"}),e.jsx(i,{disabled:!g,onClick:()=>a(t==="details"?"specs":"build"),children:"Continue"})]}),children:n?e.jsx(T,{navigation:e.jsxs(w,{children:[e.jsx(i,{variant:"ghost",children:"Overview"}),e.jsx(i,{variant:"ghost",children:"Dough"}),e.jsx(i,{variant:"ghost",children:"Filling"}),e.jsx(i,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(l,{title:"Dough",icon:D,children:e.jsx(m,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(w,{children:[e.jsxs(V,{wrap:!0,children:[e.jsx(A,{value:"single",selected:c==="single",onSelect:r,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(A,{value:"multi",selected:c==="multi",onSelect:r,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(l,{title:"Recipe details",icon:B,children:e.jsxs(w,{children:[e.jsx(m,{label:"Name",value:g,onChange:F=>k(F.target.value)}),e.jsx(P,{label:"Description"})]})})]}):e.jsx(l,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const Bt={title:"Patterns/Creation Page",component:f,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(C,{})},h={play:async({canvasElement:n})=>{const t=u(n),a=u(t.getByRole("navigation",{name:"Creation steps"})),c=a.getByRole("button",{name:"Recipe specs"});o(c).toBeDisabled(),o(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),o(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),o(c).toHaveAttribute("aria-current","step");const r=a.getByRole("button",{name:"Recipe details"});o(r).toHaveAccessibleDescription(/completed/i),await s.click(r),o(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},x={render:()=>e.jsx(C,{workspace:!0})},b={render:()=>e.jsx(C,{})},H=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function N(){const[n,t]=p.useState("enrichment"),[a,c]=p.useState(["Spring"]);return e.jsx(f,{title:"Ingredient import",stepLayout:"scroll",icon:M,iconAppearance:"filled",headingLayout:n==="batch"?"default":"fields",headingContent:n==="batch"?void 0:e.jsx(L,{primary:e.jsx(m,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(O,{label:"Batch tags",value:a,onChange:c,createLabel:r=>"Create "+r,removeLabel:r=>"Remove "+r,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:H,activeStep:n,onStepChange:t,width:"workspace",children:e.jsx(l,{title:H.find(r=>r.id===n)?.title??"",children:n==="batch"&&e.jsx(m,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const y={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(N,{}),play:async({canvasElement:n})=>{const t=u(u(n).getByRole("navigation",{name:"Creation steps"}));await o(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await o(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const a=t.getByRole("button",{name:"Ingredients and documents"});await s.click(a),await o(a).toHaveAttribute("aria-current","step")}},v={render:()=>e.jsx(N,{})};function E({headerSurface:n}){const[t,a]=p.useState(!0);return e.jsxs(f,{title:"New project",headerSurface:n,icon:B,iconAppearance:"filled",actions:e.jsx(i,{children:"Create"}),children:[e.jsx(l,{title:"Basic Information",icon:B,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(m,{label:"Name"})}),e.jsxs(l,{title:"Guidelines",icon:B,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(I,{title:"AI instructions",description:"Standing guidance for this project.",open:t,onOpenChange:a,children:e.jsx(T,{heading:e.jsx(m,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(i,{type:"button",children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(i,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(P,{label:"Instruction"})})}),e.jsx(I,{title:"Project Specs",description:"Starting targets for new recipes.",open:!0,onOpenChange:()=>{},children:e.jsx(_,{description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(i,{variant:"outline",children:[e.jsx(U,{"aria-hidden":!0}),"Create new"]}),e.jsxs(i,{variant:"outline",children:[e.jsx(q,{"aria-hidden":!0}),"Copy existing"]})]})})})]})]})}const d={args:{headerSurface:"mesh"},render:({headerSurface:n})=>e.jsx(E,{headerSurface:n})},S={...d,args:{headerSurface:"docked"}},j={render:()=>e.jsx(E,{}),play:async({canvasElement:n})=>{const t=u(n);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),o(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),o(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients")}},R={render:()=>e.jsx(E,{})};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...x.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...b.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollStepsExample />
}`,...v.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    headerSurface: "mesh"
  },
  render: ({
    headerSurface
  }) => <SetupExample headerSurface={headerSurface} />
}`,...d.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...MeshHeader,
  args: {
    headerSurface: "docked"
  }
}`,...S.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...R.parameters?.docs?.source}}};const ft=["Playground","ComponentWorkspace","FormAnatomy","ScrollableSteps","ScrollableStepsAnatomy","MeshHeader","DockedHeader","ProjectSetup","ProjectSetupAnatomy"];export{x as ComponentWorkspace,S as DockedHeader,b as FormAnatomy,d as MeshHeader,h as Playground,j as ProjectSetup,R as ProjectSetupAnatomy,y as ScrollableSteps,v as ScrollableStepsAnatomy,ft as __namedExportsOrder,Bt as default};
