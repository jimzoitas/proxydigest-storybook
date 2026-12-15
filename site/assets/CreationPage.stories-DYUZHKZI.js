import{j as e,r as c}from"./iframe-DPQBYHbS.js";import{T as q}from"./index-amsuBpkJ.js";import{B as d}from"./button-uf4HFxZF.js";import{I as u}from"./input-BSy9WqLE.js";import{T as V}from"./textarea-B0IekuMJ.js";import{S as D,F as f}from"./Text-CJ5luRL9.js";import{C,a as K,b as g,c as T,d as W,e as P,f as G}from"./index-CKhrHn53.js";import{C as O}from"./chef-hat-AWBETcrE.js";import{L as U}from"./layers-xE0JWE7z.js";import{U as z}from"./upload-CJEL0U2l.js";import{F as X}from"./file-text-BvgQa059.js";import{B as Y}from"./book-open-wePYj4AQ.js";import{B as l}from"./button-BTi9cylI.js";import{C as $}from"./card-DTrfFil8.js";import{P as J}from"./plus-DTgRPfRe.js";import{C as Q}from"./copy-CelqD_Fn.js";import{X as N}from"./x-DTczj3Od.js";import{U as Z}from"./users-C0nNugfp.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-B7laCc5X.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-D32tDQwg.js";import"./useRender-D3cwkaeR.js";import"./useRenderElement-qZWeweWk.js";import"./search-C2CWD54y.js";import"./createLucideIcon-C57e4lWF.js";import"./input-C5p8V3MB.js";import"./Input-BNkVfNSG.js";import"./useIsoLayoutEffect-D322mWzZ.js";import"./useTimeout-CCs1BOoq.js";import"./useOnMount-BEW4WygX.js";import"./useSetFieldFocused-Cmn5tRWE.js";import"./useBaseUiId-rGMvcBCx.js";import"./reason-parts-DDHw2apc.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Cb_wXTrx.js";import"./floating-BNEmHnI0.js";import"./check-CnIjjQ2t.js";import"./chevron-down-B0CjPuFG.js";import"./useControlled-DzqfvdpJ.js";import"./ListboxSeparator-DUYP4wPD.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-D1idC2ml.js";import"./useOpenChangeComplete-CmvsLXTW.js";import"./index-DqjgsOZ5.js";import"./index-BXwVUhMj.js";import"./useAnimationFrame-wjsbGGwh.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-gcuiBSpP.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-Cr9sL6qu.js";import"./with-selector-DZhe0Sid.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CRt7gWQj.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DyCRRm18.js";import"./getHighlightReason-B3jQvttM.js";import"./getPseudoElementBounds-D-vTg-jT.js";import"./serializeValue-B8e3iXO-.js";import"./filter-CyO9GzKP.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-B2xHwNd1.js";import"./DirectionContext-DK6fXPio.js";import"./useTypeahead-BQH_xHL2.js";import"./CompositeList-CUTHO7hQ.js";import"./useCompositeListItem-DwzHmvh-.js";import"./useButton-MxsuoZcf.js";import"./inertValue-DwC0a_SH.js";import"./usePositioner-ESg4d9HL.js";import"./useAnchoredPopupScrollLock-DqEn3KRR.js";import"./useInitialLiveRegionTextMutation-BtyvtUN3.js";import"./index-B8k91cqS.js";import"./slot-C6zjB93T.js";import"./Indicator-dszcsP0G.js";import"./cn-a2cGjBH1.js";import"./Button-0T4sRzOK.js";import"./loader-circle-C_pw7FGh.js";import"./field-presentation-BIthlAhp.js";/* empty css                    */import"./useTranslation-C4Iz2PKQ.js";import"./page-header-surface-aPiiX3Mj.js";import"./stepper-BlhjIbmc.js";import"./indicator-DTfOoyAA.js";import"./text-BB61LUng.js";import"./chevron-right-FZJDr-Ea.js";import"./icon-0DCaE8Bb.js";import"./circle-alert-BZ4Vi49_.js";const{expect:i,userEvent:s,within:h}=__STORYBOOK_MODULE_TEST__;function A({workspace:a=!1}){const[t,n]=c.useState("details"),[o,r]=c.useState("single"),[p,m]=c.useState("");return e.jsx(C,{title:"Create a new recipe",icon:O,width:a?"workspace":"form",activeStep:t,onStepChange:n,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!p},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!p}],actions:e.jsxs(e.Fragment,{children:[e.jsx(d,{variant:"ghost",onClick:()=>{n("details"),m("")},children:"Cancel"}),e.jsx(d,{disabled:!p,onClick:()=>n(t==="details"?"specs":"build"),children:"Continue"})]}),children:a?e.jsx(K,{navigation:e.jsxs(D,{children:[e.jsx(d,{variant:"ghost",children:"Overview"}),e.jsx(d,{variant:"ghost",children:"Dough"}),e.jsx(d,{variant:"ghost",children:"Filling"}),e.jsx(d,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(g,{title:"Dough",icon:O,children:e.jsx(u,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(D,{children:[e.jsxs(f,{wrap:!0,children:[e.jsx(T,{value:"single",selected:o==="single",onSelect:r,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(T,{value:"multi",selected:o==="multi",onSelect:r,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(g,{title:"Recipe details",icon:U,children:e.jsxs(D,{children:[e.jsx(u,{label:"Name",value:p,onChange:k=>m(k.target.value)}),e.jsx(V,{label:"Description"})]})})]}):e.jsx(g,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const Vt={title:"Patterns/Creation Page",component:C,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(A,{})},y={play:async({canvasElement:a})=>{const t=h(a),n=h(t.getByRole("navigation",{name:"Creation steps"})),o=n.getByRole("button",{name:"Recipe specs"});i(o).toBeDisabled(),i(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),i(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),i(o).toHaveAttribute("aria-current","step");const r=n.getByRole("button",{name:"Recipe details"});i(r).toHaveAccessibleDescription(/completed/i),await s.click(r),i(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},b={render:()=>e.jsx(A,{workspace:!0})},v={render:()=>e.jsx(A,{})},F=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function L(){const[a,t]=c.useState("enrichment"),[n,o]=c.useState(["Spring"]);return e.jsx(C,{title:"Ingredient import",stepLayout:"scroll",icon:z,iconAppearance:"filled",headingLayout:a==="batch"?"default":"fields",headingContent:a==="batch"?void 0:e.jsx(W,{primary:e.jsx(u,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(q,{label:"Batch tags",value:n,onChange:o,createLabel:r=>"Create "+r,removeLabel:r=>"Remove "+r,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:F,activeStep:a,onStepChange:t,width:"workspace",children:e.jsx(g,{title:F.find(r=>r.id===a)?.title??"",children:a==="batch"&&e.jsx(u,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const j={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(L,{}),play:async({canvasElement:a})=>{const t=h(h(a).getByRole("navigation",{name:"Creation steps"}));await i(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await i(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const n=t.getByRole("button",{name:"Ingredients and documents"});await s.click(n),await i(n).toHaveAttribute("aria-current","step")}},B={render:()=>e.jsx(L,{})};function I({headerSurface:a}){const[t,n]=c.useState(!0),[o,r]=c.useState(!0),[p,m]=c.useState(null),[k,E]=c.useState(!1),[_,H]=c.useState(!0);return e.jsxs(C,{title:"New project",headerSurface:a,icon:U,iconAppearance:"filled",actions:e.jsx(l,{children:"Create project"}),children:[e.jsx(g,{title:"Basic Information",icon:X,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(u,{label:"Name"})}),e.jsxs(g,{title:"Guidelines",icon:Y,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(P,{title:"AI instructions",description:"Standing guidance for this project.",open:t,onOpenChange:n,children:e.jsx(K,{heading:e.jsx(u,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(l,{emphasis:"secondary",onClick:()=>n(!1),children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(d,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(V,{label:"Instruction"})})}),e.jsx(P,{title:"Project Specs",description:"Starting targets for new recipes.",open:o,onOpenChange:r,children:p===null?e.jsx($,{appearance:"flat",surface:"muted",children:e.jsx(G,{description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(l,{emphasis:"tertiary",onClick:()=>{m("Project specs"),E(!0)},children:[e.jsx(J,{"aria-hidden":!0}),"Create new"]}),e.jsxs(l,{emphasis:"tertiary",onClick:()=>m("Oat drink specs"),children:[e.jsx(Q,{"aria-hidden":!0}),"Copy existing"]})]})})}):k?e.jsxs(f,{gap:"2",wrap:!0,children:[e.jsx(u,{"aria-label":"Project Specs title",value:p,onChange:M=>m(M.target.value)}),e.jsx(l,{emphasis:"secondary",disabled:!p.trim(),onClick:()=>E(!1),children:"Done"})]}):e.jsxs(f,{gap:"2",wrap:!0,children:[e.jsx("span",{children:p}),e.jsx(l,{emphasis:"tertiary",onClick:()=>E(!0),children:"Edit"}),e.jsxs(l,{emphasis:"ghost",onClick:()=>m(null),children:[e.jsx(N,{"aria-hidden":!0}),"Remove from project"]})]})})]}),e.jsx(g,{title:"Access",icon:Z,appearance:"setup",compact:!0,iconTone:"teal",contentAlign:"title",children:_?e.jsxs(f,{gap:"2",wrap:!0,children:[e.jsx("span",{children:"Dana King"}),e.jsx(l,{iconOnly:!0,size:"small",emphasis:"ghost","aria-label":"Remove member Dana King",onClick:()=>H(!1),children:e.jsx(N,{"aria-hidden":!0})})]}):e.jsx(l,{emphasis:"tertiary",onClick:()=>H(!0),children:"Invite Dana King"})})]})}const x={args:{headerSurface:"mesh"},render:({headerSurface:a})=>e.jsx(I,{headerSurface:a})},S={...x,args:{headerSurface:"docked"}},w={render:()=>e.jsx(I,{}),play:async({canvasElement:a})=>{const t=h(a);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients");const n=h(t.getByRole("region",{name:"Project Specs"}));await s.click(n.getByRole("button",{name:"Create new"}));const o=n.getByRole("button",{name:"Done"});await i(o).toHaveAttribute("data-emphasis","secondary"),await s.click(o);const r=n.getByRole("button",{name:"Remove from project"});await i(r).toHaveAttribute("data-intent","action"),await s.click(r),await i(n.getByText(/^No project specs yet/)).toBeVisible(),await s.click(t.getByRole("button",{name:"Remove member Dana King"})),await i(t.queryByText("Dana King")).not.toBeInTheDocument()}},R={render:()=>e.jsx(I,{})};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
