import{j as e,r as c}from"./iframe-CZYXov9P.js";/* empty css                      */import{T as z}from"./index-DvUGquZ7.js";import{B as g}from"./button-btviNNTv.js";import{I as h}from"./input-OG91yo5X.js";import{T as q}from"./textarea-ZT51nC2X.js";import{S as H,F as E}from"./Text-5-KsZdJI.js";import{C as y,a as d,b as K,c as N,d as X,e as F,f as Y}from"./index-BvJIuZnz.js";import{C as O}from"./chef-hat-CXeJjrZI.js";import{L as M}from"./layers-BNckGCdc.js";import{U as $}from"./upload-B5DKFYUi.js";import{F as J}from"./file-text-CL0EzN1N.js";import{B as Q}from"./book-open-DlUjSZmW.js";import{B as l}from"./button-D72G0_y6.js";import{P as Z}from"./plus-BvaLMX4J.js";import{C as ee}from"./copy-DG_KW1f7.js";import{X as L}from"./x-CeGkXHtd.js";import{U as te}from"./users-DvCXjCKp.js";import{C as ae}from"./card-Cr-dCQju.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-CyFXd-u8.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-DVjBeFnh.js";import"./useRender-1UC7_SBj.js";import"./useRenderElement-C88YytSA.js";import"./search-DPHsz8SI.js";import"./createLucideIcon-DaXqdCyH.js";import"./input-C8r5rjWd.js";import"./Input-D1UAEcB1.js";import"./useIsoLayoutEffect-BG3bqcnA.js";import"./useTimeout-BnD7fZD4.js";import"./useOnMount-BuCKk5Ka.js";import"./useSetFieldFocused-DD7jXZKX.js";import"./useBaseUiId-DTFqjkTF.js";import"./reason-parts-_38d1tBM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-uZgjJKwk.js";import"./floating-BNEmHnI0.js";import"./check-bDjQNYqq.js";import"./chevron-down-nbGondK3.js";import"./useControlled-CRRMWmJ-.js";import"./ListboxSeparator-6-aBMXxF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-ClyfcUv-.js";import"./useOpenChangeComplete-CNyXWUc9.js";import"./index-qqs3jrHD.js";import"./index-B4bYgqv-.js";import"./useAnimationFrame-DQ1Ck22J.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BWHBA7OI.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLX5dtfz.js";import"./with-selector-DdFjKt5H.js";import"./useTransitionStatus-RcdWyG8G.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-B4iSPVF9.js";import"./getHighlightReason-DDiCCmNP.js";import"./getPseudoElementBounds-BIOApeIF.js";import"./serializeValue-B8e3iXO-.js";import"./filter-68VRrnq0.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-hHOo9-ZX.js";import"./DirectionContext-BrbNk4qZ.js";import"./useTypeahead-LXNH-8S0.js";import"./CompositeList-C263R77s.js";import"./useCompositeListItem-Djb1g42f.js";import"./useButton-ZZa8EQIy.js";import"./inertValue-Cn4z4Yit.js";import"./usePositioner--z6Q7cwv.js";import"./useAnchoredPopupScrollLock-dpLGid5J.js";import"./useInitialLiveRegionTextMutation-BRLu1TFf.js";import"./index-B8k91cqS.js";import"./slot-C7_yGlsc.js";import"./Indicator-V3Pn9Q0M.js";import"./cn-a2cGjBH1.js";import"./Button-C8to5FqA.js";import"./loader-circle-CeQqr5-X.js";import"./field-presentation-B00Kmy3w.js";/* empty css                    */import"./useTranslation-jlF0yXPU.js";import"./page-header-surface-6fMYaTkS.js";import"./stepper-COJQ8SDt.js";import"./indicator-Btp3zkcO.js";import"./text-XNk4nXD9.js";import"./tooltip-DaeHa5wH.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BByk0VGs.js";import"./store-BvO1PRRU.js";import"./safePolygon-ByJ7R1Xh.js";import"./useFocus-1jSjBk2-.js";import"./usePopupHandleStore-CLJk3QDz.js";import"./FloatingPortalLite-BAEkAdJm.js";import"./chevron-right-D6DGOrNe.js";import"./icon-BpRl8MTr.js";import"./circle-alert-CCfhu7qh.js";import"./spinner-markup-CbrgN9oY.js";import"./empty-state-illustration-Cj73d_zB.js";import"./sparkle-Deb1Eiw-.js";import"./sparkles-CPS7w0kT.js";const{expect:r,fireEvent:V,userEvent:s,waitFor:_,within:m}=__STORYBOOK_MODULE_TEST__;function I({workspace:a=!1}){const[t,n]=c.useState("details"),[o,i]=c.useState("single"),[p,u]=c.useState("");return e.jsx(y,{title:"Create a new recipe",icon:O,width:a?"workspace":"form",activeStep:t,onStepChange:n,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!p},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!p}],actions:e.jsxs(e.Fragment,{children:[e.jsx(g,{variant:"ghost",onClick:()=>{n("details"),u("")},children:"Cancel"}),e.jsx(g,{disabled:!p,onClick:()=>n(t==="details"?"specs":"build"),children:"Continue"})]}),children:a?e.jsx(K,{navigation:e.jsxs(H,{children:[e.jsx(g,{variant:"ghost",children:"Overview"}),e.jsx(g,{variant:"ghost",children:"Dough"}),e.jsx(g,{variant:"ghost",children:"Filling"}),e.jsx(g,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(d,{title:"Dough",icon:O,children:e.jsx(h,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(H,{children:[e.jsxs(E,{wrap:!0,children:[e.jsx(N,{value:"single",selected:o==="single",onSelect:i,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(N,{value:"multi",selected:o==="multi",onSelect:i,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(d,{title:"Recipe details",icon:M,children:e.jsxs(H,{children:[e.jsx(h,{label:"Name",value:p,onChange:A=>u(A.target.value)}),e.jsx(q,{label:"Description"})]})})]}):e.jsx(d,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const Zt={title:"Patterns/Creation Page",component:y,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(I,{})},v={play:async({canvasElement:a})=>{const t=m(a),n=m(t.getByRole("navigation",{name:"Creation steps"})),o=n.getByRole("button",{name:"Recipe specs"});r(o).toBeDisabled(),r(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),r(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),r(o).toHaveAttribute("aria-current","step");const i=n.getByRole("button",{name:"Recipe details"});r(i).toHaveAccessibleDescription(/completed/i),await s.click(i),r(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},b={render:()=>e.jsx(I,{workspace:!0})},w={render:()=>e.jsx(I,{})},k=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function U(){const[a,t]=c.useState("enrichment"),[n,o]=c.useState(["Spring"]);return e.jsx(y,{title:"Ingredient import",stepLayout:"scroll",icon:$,iconAppearance:"filled",headingLayout:a==="batch"?"default":"fields",headingContent:a==="batch"?void 0:e.jsx(X,{primary:e.jsx(h,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(z,{label:"Batch tags",value:n,onChange:o,createLabel:i=>"Create "+i,removeLabel:i=>"Remove "+i,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:k,activeStep:a,onStepChange:t,width:"workspace",children:e.jsx(d,{title:k.find(i=>i.id===a)?.title??"",children:a==="batch"&&e.jsx(h,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const j={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(U,{}),play:async({canvasElement:a})=>{const t=m(m(a).getByRole("navigation",{name:"Creation steps"}));await r(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await r(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const n=t.getByRole("button",{name:"Ingredients and documents"});await s.click(n),await r(n).toHaveAttribute("aria-current","step")}},B={render:()=>e.jsx(y,{title:"Ingredient import",stepLayout:"scroll",width:"workspace",steps:k.map(({id:a,title:t})=>({id:a,title:t,completed:!0})),children:e.jsx(d,{title:"Batch imported",children:"All ingredients were imported."})}),play:async({canvasElement:a})=>{const t=m(a).getByRole("navigation",{name:"Creation steps"}),n=m(t).getAllByRole("listitem");await r(n).toHaveLength(k.length),await r(t.querySelector("[aria-current]")).toBeNull(),await Promise.all(n.map(async o=>{await r(o).toHaveAccessibleDescription("Completed"),await r(o).toHaveAttribute("data-completed","true")}))}},S={render:()=>e.jsx(U,{})};function P({headerSurface:a}){const[t,n]=c.useState(!0),[o,i]=c.useState(!0),[p,u]=c.useState(null),[A,D]=c.useState(!1),[W,T]=c.useState(!0);return e.jsxs(y,{title:"New project",headerSurface:a,icon:M,iconAppearance:"filled",actions:e.jsx(l,{children:"Create project"}),children:[e.jsx(d,{title:"Basic Information",icon:J,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(h,{label:"Name"})}),e.jsxs(d,{title:"Guidelines",icon:Q,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(F,{title:"AI instructions",description:"Standing guidance for this project.",open:t,onOpenChange:n,children:e.jsx(K,{heading:e.jsx(h,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(l,{emphasis:"secondary",onClick:()=>n(!1),children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(g,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(q,{label:"Instruction"})})}),e.jsx(F,{title:"Project Specs",description:"Starting targets for new recipes.",open:o,onOpenChange:i,children:p===null?e.jsx(ae,{appearance:"flat",surface:"muted",children:e.jsx(Y,{illustration:"specifications",description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(l,{emphasis:"tertiary",onClick:()=>{u("Project specs"),D(!0)},children:[e.jsx(Z,{"aria-hidden":!0}),"Create new"]}),e.jsxs(l,{emphasis:"tertiary",onClick:()=>u("Oat drink specs"),children:[e.jsx(ee,{"aria-hidden":!0}),"Copy existing"]})]})})}):A?e.jsxs(E,{gap:"2",wrap:!0,children:[e.jsx(h,{"aria-label":"Project Specs title",value:p,onChange:G=>u(G.target.value)}),e.jsx(l,{emphasis:"secondary",disabled:!p.trim(),onClick:()=>D(!1),children:"Done"})]}):e.jsxs(E,{gap:"2",wrap:!0,children:[e.jsx("span",{children:p}),e.jsx(l,{emphasis:"tertiary",onClick:()=>D(!0),children:"Edit"}),e.jsxs(l,{emphasis:"ghost",onClick:()=>u(null),children:[e.jsx(L,{"aria-hidden":!0}),"Remove from project"]})]})})]}),e.jsx(d,{title:"Access",icon:te,appearance:"setup",compact:!0,iconTone:"teal",contentAlign:"title",children:W?e.jsxs(E,{gap:"2",wrap:!0,children:[e.jsx("span",{children:"Dana King"}),e.jsx(l,{iconOnly:!0,size:"small",emphasis:"ghost","aria-label":"Remove member Dana King",onClick:()=>T(!1),children:e.jsx(L,{"aria-hidden":!0})})]}):e.jsx(l,{emphasis:"tertiary",onClick:()=>T(!0),children:"Invite Dana King"})})]})}const x={args:{headerSurface:"mesh"},render:({headerSurface:a})=>e.jsx("div",{className:"pf-story-table-frame",children:e.jsx(P,{headerSurface:a})}),play:async({canvasElement:a})=>{const o=m(a).getByRole("heading",{name:"New project"}).closest("header"),i=a.querySelector(".pf-creation-page__body");if(!i)throw new Error("Missing creation viewport");await r(o).toHaveAttribute("data-appearance","mesh"),await V.scroll(i,{target:{scrollTop:1}}),await _(()=>r(o).toHaveAttribute("data-appearance","docked")),await V.scroll(i,{target:{scrollTop:0}}),await _(()=>r(o).toHaveAttribute("data-appearance","mesh"))}},f={args:{headerSurface:"docked"},render:x.render},R={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=m(a);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),r(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),r(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients");const n=m(t.getByRole("region",{name:"Project Specs"}));await s.click(n.getByRole("button",{name:"Create new"}));const o=n.getByRole("button",{name:"Done"});await r(o).toHaveAttribute("data-emphasis","secondary"),await s.click(o);const i=n.getByRole("button",{name:"Remove from project"});await r(i).toHaveAttribute("data-intent","action"),await s.click(i),await r(n.getByText(/^No project specs yet/)).toBeVisible(),await s.click(t.getByRole("button",{name:"Remove member Dana King"})),await r(t.queryByText("Dana King")).not.toBeInTheDocument()}},C={render:()=>e.jsx(P,{})};v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <Example workspace />
}`,...b.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => <Example />
}`,...w.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
  render: () => <CreationPage title="Ingredient import" stepLayout="scroll" width="workspace" steps={batchSteps.map(({
    id,
    title
  }) => ({
    id,
    title,
    completed: true
  }))}>
      <CreationPageSection title="Batch imported">
        All ingredients were imported.
      </CreationPageSection>
    </CreationPage>,
  play: async ({
    canvasElement
  }) => {
    const nav = within(canvasElement).getByRole("navigation", {
      name: "Creation steps"
    });
    const steps = within(nav).getAllByRole("listitem");
    await expect(steps).toHaveLength(batchSteps.length);
    await expect(nav.querySelector("[aria-current]")).toBeNull();
    await Promise.all(steps.map(async step => {
      await expect(step).toHaveAccessibleDescription("Completed");
      await expect(step).toHaveAttribute("data-completed", "true");
    }));
  }
}`,...B.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollStepsExample />
}`,...S.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    headerSurface: "mesh"
  },
  render: ({
    headerSurface
  }) => <div className="pf-story-table-frame">
      <SetupExample headerSurface={headerSurface} />
    </div>,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const heading = canvas.getByRole("heading", {
      name: "New project"
    });
    const header = heading.closest("header");
    const viewport = canvasElement.querySelector(".pf-creation-page__body");
    if (!viewport) throw new Error("Missing creation viewport");
    await expect(header).toHaveAttribute("data-appearance", "mesh");
    await fireEvent.scroll(viewport, {
      target: {
        scrollTop: 1
      }
    });
    await waitFor(() => expect(header).toHaveAttribute("data-appearance", "docked"));
    await fireEvent.scroll(viewport, {
      target: {
        scrollTop: 0
      }
    });
    await waitFor(() => expect(header).toHaveAttribute("data-appearance", "mesh"));
  }
}`,...x.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    headerSurface: "docked"
  },
  render: MeshHeader.render
}`,...f.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...C.parameters?.docs?.source}}};const ea=["Playground","ComponentWorkspace","FormAnatomy","ScrollableSteps","CompletedSteps","ScrollableStepsAnatomy","MeshHeader","DockedHeader","ProjectSetup","ProjectSetupAnatomy"];export{B as CompletedSteps,b as ComponentWorkspace,f as DockedHeader,w as FormAnatomy,x as MeshHeader,v as Playground,R as ProjectSetup,C as ProjectSetupAnatomy,j as ScrollableSteps,S as ScrollableStepsAnatomy,ea as __namedExportsOrder,Zt as default};
