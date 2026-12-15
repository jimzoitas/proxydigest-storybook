import{j as e,r as c}from"./iframe-Cld12ChX.js";import{T as q}from"./index-XIXZmlwL.js";import{B as d}from"./button-BxGyxNa1.js";import{I as u}from"./input-Chza9DnS.js";import{T as V}from"./textarea-CA2C9jym.js";import{S as D,F as f}from"./Text-CGUv-0oI.js";import{C,a as K,b as g,c as T,d as W,e as P,f as G}from"./index-cilvzwaw.js";import{C as O}from"./chef-hat-B03by2GG.js";import{L as U}from"./layers-CVMpR-PW.js";import{U as z}from"./upload-BugUZKHc.js";import{F as X}from"./file-text-Dy0WjgrT.js";import{B as Y}from"./book-open-DEUxQMVv.js";import{B as l}from"./button-BwAwrJaq.js";import{C as $}from"./card-l3_0_15R.js";import{P as J}from"./plus-CjcXZ7oC.js";import{C as Q}from"./copy-BccnDm2o.js";import{X as N}from"./x-BxYtBuah.js";import{U as Z}from"./users-ChJYv8IU.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-I_O4AFSW.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-XEeC5ova.js";import"./useRender-C1ARz6q1.js";import"./useRenderElement-CA0pG72-.js";import"./search-TJ6dO2NW.js";import"./createLucideIcon-ChrHQaGe.js";import"./input-DXFcQ33H.js";import"./Input-CvXmFGf3.js";import"./useIsoLayoutEffect-eNE6ThSY.js";import"./useTimeout-Bh7zSkQk.js";import"./useOnMount-C008nIH9.js";import"./useSetFieldFocused-izFj-wcS.js";import"./useBaseUiId-DduRU168.js";import"./reason-parts-0aWmHeVY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C8B-Glfo.js";import"./floating-BNEmHnI0.js";import"./check-OWeWabbt.js";import"./chevron-down-Z9r7I_CX.js";import"./useControlled-CMwMkUOg.js";import"./ListboxSeparator-BsC9TaaZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BTuKOXGQ.js";import"./useOpenChangeComplete-D9YItNp8.js";import"./index-CTIHwEJZ.js";import"./index-xXXtggAi.js";import"./useAnimationFrame-B8bjdPx4.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-FdTYNa1-.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BesMRCxc.js";import"./with-selector-HdoWamaY.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-B5qULjK_.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DEt09udl.js";import"./getHighlightReason-K_VyBFrI.js";import"./getPseudoElementBounds-C4KjCCuE.js";import"./serializeValue-B8e3iXO-.js";import"./filter-BHX7zEAu.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-ClBDmOPK.js";import"./DirectionContext-SVD5npQi.js";import"./useTypeahead-BzjgQbmQ.js";import"./CompositeList-C0Uj_fel.js";import"./useCompositeListItem-ar4PHvXG.js";import"./useButton-VEsODvxV.js";import"./inertValue-DRFX7EUF.js";import"./usePositioner-DH2etGhW.js";import"./useAnchoredPopupScrollLock-Cap4zIaJ.js";import"./useInitialLiveRegionTextMutation--ipG8LQp.js";import"./index-B8k91cqS.js";import"./slot-Cqg-IdmC.js";import"./Indicator-BpMmTexQ.js";import"./cn-a2cGjBH1.js";import"./Button-C-eGulrZ.js";import"./loader-circle-XTfbM9Ix.js";import"./field-presentation-DH5BYzxv.js";/* empty css                    */import"./useTranslation-D25ZWRB_.js";import"./page-header-surface-BuJrstaf.js";import"./stepper-CLvHxiBe.js";import"./indicator-BTe6p0VN.js";import"./text-VW9CaUNC.js";import"./chevron-right-CXRBAX9k.js";import"./icon-HeBdruAj.js";import"./circle-alert-BsqZCd_5.js";const{expect:i,userEvent:s,within:h}=__STORYBOOK_MODULE_TEST__;function A({workspace:a=!1}){const[t,n]=c.useState("details"),[o,r]=c.useState("single"),[p,m]=c.useState("");return e.jsx(C,{title:"Create a new recipe",icon:O,width:a?"workspace":"form",activeStep:t,onStepChange:n,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!p},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!p}],actions:e.jsxs(e.Fragment,{children:[e.jsx(d,{variant:"ghost",onClick:()=>{n("details"),m("")},children:"Cancel"}),e.jsx(d,{disabled:!p,onClick:()=>n(t==="details"?"specs":"build"),children:"Continue"})]}),children:a?e.jsx(K,{navigation:e.jsxs(D,{children:[e.jsx(d,{variant:"ghost",children:"Overview"}),e.jsx(d,{variant:"ghost",children:"Dough"}),e.jsx(d,{variant:"ghost",children:"Filling"}),e.jsx(d,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(g,{title:"Dough",icon:O,children:e.jsx(u,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(D,{children:[e.jsxs(f,{wrap:!0,children:[e.jsx(T,{value:"single",selected:o==="single",onSelect:r,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(T,{value:"multi",selected:o==="multi",onSelect:r,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(g,{title:"Recipe details",icon:U,children:e.jsxs(D,{children:[e.jsx(u,{label:"Name",value:p,onChange:k=>m(k.target.value)}),e.jsx(V,{label:"Description"})]})})]}):e.jsx(g,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const Vt={title:"Patterns/Creation Page",component:C,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(A,{})},y={play:async({canvasElement:a})=>{const t=h(a),n=h(t.getByRole("navigation",{name:"Creation steps"})),o=n.getByRole("button",{name:"Recipe specs"});i(o).toBeDisabled(),i(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),i(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),i(o).toHaveAttribute("aria-current","step");const r=n.getByRole("button",{name:"Recipe details"});i(r).toHaveAccessibleDescription(/completed/i),await s.click(r),i(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},b={render:()=>e.jsx(A,{workspace:!0})},v={render:()=>e.jsx(A,{})},F=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function L(){const[a,t]=c.useState("enrichment"),[n,o]=c.useState(["Spring"]);return e.jsx(C,{title:"Ingredient import",stepLayout:"scroll",icon:z,iconAppearance:"filled",headingLayout:a==="batch"?"default":"fields",headingContent:a==="batch"?void 0:e.jsx(W,{primary:e.jsx(u,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(q,{label:"Batch tags",value:n,onChange:o,createLabel:r=>"Create "+r,removeLabel:r=>"Remove "+r,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:F,activeStep:a,onStepChange:t,width:"workspace",children:e.jsx(g,{title:F.find(r=>r.id===a)?.title??"",children:a==="batch"&&e.jsx(u,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const j={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(L,{}),play:async({canvasElement:a})=>{const t=h(h(a).getByRole("navigation",{name:"Creation steps"}));await i(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await i(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const n=t.getByRole("button",{name:"Ingredients and documents"});await s.click(n),await i(n).toHaveAttribute("aria-current","step")}},B={render:()=>e.jsx(L,{})};function I({headerSurface:a}){const[t,n]=c.useState(!0),[o,r]=c.useState(!0),[p,m]=c.useState(null),[k,E]=c.useState(!1),[_,H]=c.useState(!0);return e.jsxs(C,{title:"New project",headerSurface:a,icon:U,iconAppearance:"filled",actions:e.jsx(l,{children:"Create project"}),children:[e.jsx(g,{title:"Basic Information",icon:X,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(u,{label:"Name"})}),e.jsxs(g,{title:"Guidelines",icon:Y,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(P,{title:"AI instructions",description:"Standing guidance for this project.",open:t,onOpenChange:n,children:e.jsx(K,{heading:e.jsx(u,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(l,{emphasis:"secondary",onClick:()=>n(!1),children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(d,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(V,{label:"Instruction"})})}),e.jsx(P,{title:"Project Specs",description:"Starting targets for new recipes.",open:o,onOpenChange:r,children:p===null?e.jsx($,{appearance:"flat",surface:"muted",children:e.jsx(G,{description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(l,{emphasis:"tertiary",onClick:()=>{m("Project specs"),E(!0)},children:[e.jsx(J,{"aria-hidden":!0}),"Create new"]}),e.jsxs(l,{emphasis:"tertiary",onClick:()=>m("Oat drink specs"),children:[e.jsx(Q,{"aria-hidden":!0}),"Copy existing"]})]})})}):k?e.jsxs(f,{gap:"2",wrap:!0,children:[e.jsx(u,{"aria-label":"Project Specs title",value:p,onChange:M=>m(M.target.value)}),e.jsx(l,{emphasis:"secondary",disabled:!p.trim(),onClick:()=>E(!1),children:"Done"})]}):e.jsxs(f,{gap:"2",wrap:!0,children:[e.jsx("span",{children:p}),e.jsx(l,{emphasis:"tertiary",onClick:()=>E(!0),children:"Edit"}),e.jsxs(l,{emphasis:"ghost",onClick:()=>m(null),children:[e.jsx(N,{"aria-hidden":!0}),"Remove from project"]})]})})]}),e.jsx(g,{title:"Access",icon:Z,appearance:"setup",compact:!0,iconTone:"teal",contentAlign:"title",children:_?e.jsxs(f,{gap:"2",wrap:!0,children:[e.jsx("span",{children:"Dana King"}),e.jsx(l,{iconOnly:!0,size:"small",emphasis:"ghost","aria-label":"Remove member Dana King",onClick:()=>H(!1),children:e.jsx(N,{"aria-hidden":!0})})]}):e.jsx(l,{emphasis:"tertiary",onClick:()=>H(!0),children:"Invite Dana King"})})]})}const x={args:{headerSurface:"mesh"},render:({headerSurface:a})=>e.jsx(I,{headerSurface:a})},S={...x,args:{headerSurface:"docked"}},w={render:()=>e.jsx(I,{}),play:async({canvasElement:a})=>{const t=h(a);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients");const n=h(t.getByRole("region",{name:"Project Specs"}));await s.click(n.getByRole("button",{name:"Create new"}));const o=n.getByRole("button",{name:"Done"});await i(o).toHaveAttribute("data-emphasis","secondary"),await s.click(o);const r=n.getByRole("button",{name:"Remove from project"});await i(r).toHaveAttribute("data-intent","action"),await s.click(r),await i(n.getByText(/^No project specs yet/)).toBeVisible(),await s.click(t.getByRole("button",{name:"Remove member Dana King"})),await i(t.queryByText("Dana King")).not.toBeInTheDocument()}},R={render:()=>e.jsx(I,{})};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...b.parameters?.docs?.source}}};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...v.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollStepsExample />
}`,...B.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    headerSurface: "mesh"
  },
  render: ({
    headerSurface
  }) => <SetupExample headerSurface={headerSurface} />
}`,...x.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  ...MeshHeader,
  args: {
    headerSurface: "docked"
  }
}`,...S.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
    const specs = within(c.getByRole("region", {
      name: "Project Specs"
    }));
    await userEvent.click(specs.getByRole("button", {
      name: "Create new"
    }));
    const done = specs.getByRole("button", {
      name: "Done"
    });
    await expect(done).toHaveAttribute("data-emphasis", "secondary");
    await userEvent.click(done);
    const remove = specs.getByRole("button", {
      name: "Remove from project"
    });
    await expect(remove).toHaveAttribute("data-intent", "action");
    await userEvent.click(remove);
    await expect(specs.getByText(/^No project specs yet/)).toBeVisible();
    await userEvent.click(c.getByRole("button", {
      name: "Remove member Dana King"
    }));
    await expect(c.queryByText("Dana King")).not.toBeInTheDocument();
  }
}`,...w.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...R.parameters?.docs?.source}}};const Kt=["Playground","ComponentWorkspace","FormAnatomy","ScrollableSteps","ScrollableStepsAnatomy","MeshHeader","DockedHeader","ProjectSetup","ProjectSetupAnatomy"];export{b as ComponentWorkspace,S as DockedHeader,v as FormAnatomy,x as MeshHeader,y as Playground,w as ProjectSetup,R as ProjectSetupAnatomy,j as ScrollableSteps,B as ScrollableStepsAnatomy,Kt as __namedExportsOrder,Vt as default};
