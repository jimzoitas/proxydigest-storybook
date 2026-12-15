import{j as e,r as c}from"./iframe-DqNC_tlw.js";/* empty css                      */import{T as G}from"./index-CBuJ9uqm.js";import{B as d}from"./button-ChFDYuf9.js";import{I as u}from"./input-BPa3Ht9q.js";import{T as K}from"./textarea-B7sp9Tiu.js";import{S as A,F as R}from"./Text-CQo26pd9.js";import{C,a as M,b as g,c as T,d as z,e as P,f as X}from"./index-BA2FeeES.js";import{C as N}from"./chef-hat-Mpa2T-j3.js";import{L as U}from"./layers-CkpE8_9-.js";import{U as Y}from"./upload-etThxCXW.js";import{F as $}from"./file-text-GFafEsbi.js";import{B as J}from"./book-open-BQ8F4cqK.js";import{B as l}from"./button-C6CBDX5g.js";import{C as Q}from"./card-GvPsPDzH.js";import{P as Z}from"./plus-BwW5FxyA.js";import{C as ee}from"./copy-D95qMuCt.js";import{X as F}from"./x-DS9YF_dJ.js";import{U as te}from"./users-Dsp_fiv9.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-DlGx911L.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-sgSZq2GQ.js";import"./useRender-DraDHNg4.js";import"./useRenderElement-CcpAQ9aQ.js";import"./search-BTNg9NCU.js";import"./createLucideIcon-BppfebZd.js";import"./input-C0SQJzDM.js";import"./Input-DBK1MpPj.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useTimeout-B-OZUzqg.js";import"./useOnMount-BqYqLAen.js";import"./useSetFieldFocused-Ch-eCGNR.js";import"./useBaseUiId-CuZkhRxE.js";import"./reason-parts-CM5T-c6A.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CuUG9eYr.js";import"./floating-BNEmHnI0.js";import"./check-DsRhI8Gh.js";import"./chevron-down-DPNI6wn5.js";import"./useControlled-DDqVFbsE.js";import"./ListboxSeparator-CdiQIIRA.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./useAnimationFrame-BIUgbLzP.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DJ-3Le2q.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BUYQvmnA.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-DOFESRJM.js";import"./getHighlightReason-7L0B95SL.js";import"./getPseudoElementBounds-0HnqljkT.js";import"./serializeValue-B8e3iXO-.js";import"./filter-ybp3JVQd.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-BQ4yhFdB.js";import"./DirectionContext-isFc8ise.js";import"./useTypeahead-BkIwNZN9.js";import"./CompositeList-Cw-Q4duq.js";import"./useCompositeListItem-C6co_5Jl.js";import"./useButton-BWIwkOKy.js";import"./inertValue-HZvaOBeU.js";import"./usePositioner-DMfT9GMf.js";import"./useAnchoredPopupScrollLock-Bj8rPWyH.js";import"./useInitialLiveRegionTextMutation-DecwkVWt.js";import"./index-B8k91cqS.js";import"./slot-Yp75R-NM.js";import"./Indicator-C3-NatPe.js";import"./cn-a2cGjBH1.js";import"./Button-BFJ4AWzm.js";import"./loader-circle-BeNSxssc.js";import"./field-presentation-SDEZ7_T3.js";/* empty css                    */import"./useTranslation-B_Hr4w5Y.js";import"./page-header-surface-BkeRjXzp.js";import"./stepper-CAVeHcxR.js";import"./indicator-C5r7ykGP.js";import"./text-CTZIflig.js";import"./tooltip-DM-iV0qF.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-r27Ql19-.js";import"./store-Bk1Fh4_-.js";import"./safePolygon-Bh8GRAow.js";import"./useFocus-C1UI0sns.js";import"./usePopupHandleStore-Da_7loOc.js";import"./FloatingPortalLite-2ch51lbf.js";import"./chevron-right-CzPPgty-.js";import"./icon-DwAK7OXd.js";import"./circle-alert-hbb1vvOr.js";const{expect:i,fireEvent:O,userEvent:s,waitFor:V,within:h}=__STORYBOOK_MODULE_TEST__;function D({workspace:n=!1}){const[t,a]=c.useState("details"),[o,r]=c.useState("single"),[p,m]=c.useState("");return e.jsx(C,{title:"Create a new recipe",icon:N,width:n?"workspace":"form",activeStep:t,onStepChange:a,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!p},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!p}],actions:e.jsxs(e.Fragment,{children:[e.jsx(d,{variant:"ghost",onClick:()=>{a("details"),m("")},children:"Cancel"}),e.jsx(d,{disabled:!p,onClick:()=>a(t==="details"?"specs":"build"),children:"Continue"})]}),children:n?e.jsx(M,{navigation:e.jsxs(A,{children:[e.jsx(d,{variant:"ghost",children:"Overview"}),e.jsx(d,{variant:"ghost",children:"Dough"}),e.jsx(d,{variant:"ghost",children:"Filling"}),e.jsx(d,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(g,{title:"Dough",icon:N,children:e.jsx(u,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(A,{children:[e.jsxs(R,{wrap:!0,children:[e.jsx(T,{value:"single",selected:o==="single",onSelect:r,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(T,{value:"multi",selected:o==="multi",onSelect:r,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(g,{title:"Recipe details",icon:U,children:e.jsxs(A,{children:[e.jsx(u,{label:"Name",value:p,onChange:E=>m(E.target.value)}),e.jsx(K,{label:"Description"})]})})]}):e.jsx(g,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const Yt={title:"Patterns/Creation Page",component:C,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(D,{})},y={play:async({canvasElement:n})=>{const t=h(n),a=h(t.getByRole("navigation",{name:"Creation steps"})),o=a.getByRole("button",{name:"Recipe specs"});i(o).toBeDisabled(),i(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),i(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),i(o).toHaveAttribute("aria-current","step");const r=a.getByRole("button",{name:"Recipe details"});i(r).toHaveAccessibleDescription(/completed/i),await s.click(r),i(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},b={render:()=>e.jsx(D,{workspace:!0})},v={render:()=>e.jsx(D,{})},_=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function L(){const[n,t]=c.useState("enrichment"),[a,o]=c.useState(["Spring"]);return e.jsx(C,{title:"Ingredient import",stepLayout:"scroll",icon:Y,iconAppearance:"filled",headingLayout:n==="batch"?"default":"fields",headingContent:n==="batch"?void 0:e.jsx(z,{primary:e.jsx(u,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(G,{label:"Batch tags",value:a,onChange:o,createLabel:r=>"Create "+r,removeLabel:r=>"Remove "+r,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:_,activeStep:n,onStepChange:t,width:"workspace",children:e.jsx(g,{title:_.find(r=>r.id===n)?.title??"",children:n==="batch"&&e.jsx(u,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const w={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(L,{}),play:async({canvasElement:n})=>{const t=h(h(n).getByRole("navigation",{name:"Creation steps"}));await i(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await i(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const a=t.getByRole("button",{name:"Ingredients and documents"});await s.click(a),await i(a).toHaveAttribute("aria-current","step")}},j={render:()=>e.jsx(L,{})};function H({headerSurface:n}){const[t,a]=c.useState(!0),[o,r]=c.useState(!0),[p,m]=c.useState(null),[E,k]=c.useState(!1),[q,I]=c.useState(!0);return e.jsxs(C,{title:"New project",headerSurface:n,icon:U,iconAppearance:"filled",actions:e.jsx(l,{children:"Create project"}),children:[e.jsx(g,{title:"Basic Information",icon:$,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(u,{label:"Name"})}),e.jsxs(g,{title:"Guidelines",icon:J,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(P,{title:"AI instructions",description:"Standing guidance for this project.",open:t,onOpenChange:a,children:e.jsx(M,{heading:e.jsx(u,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(l,{emphasis:"secondary",onClick:()=>a(!1),children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(d,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(K,{label:"Instruction"})})}),e.jsx(P,{title:"Project Specs",description:"Starting targets for new recipes.",open:o,onOpenChange:r,children:p===null?e.jsx(Q,{appearance:"flat",surface:"muted",children:e.jsx(X,{description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(l,{emphasis:"tertiary",onClick:()=>{m("Project specs"),k(!0)},children:[e.jsx(Z,{"aria-hidden":!0}),"Create new"]}),e.jsxs(l,{emphasis:"tertiary",onClick:()=>m("Oat drink specs"),children:[e.jsx(ee,{"aria-hidden":!0}),"Copy existing"]})]})})}):E?e.jsxs(R,{gap:"2",wrap:!0,children:[e.jsx(u,{"aria-label":"Project Specs title",value:p,onChange:W=>m(W.target.value)}),e.jsx(l,{emphasis:"secondary",disabled:!p.trim(),onClick:()=>k(!1),children:"Done"})]}):e.jsxs(R,{gap:"2",wrap:!0,children:[e.jsx("span",{children:p}),e.jsx(l,{emphasis:"tertiary",onClick:()=>k(!0),children:"Edit"}),e.jsxs(l,{emphasis:"ghost",onClick:()=>m(null),children:[e.jsx(F,{"aria-hidden":!0}),"Remove from project"]})]})})]}),e.jsx(g,{title:"Access",icon:te,appearance:"setup",compact:!0,iconTone:"teal",contentAlign:"title",children:q?e.jsxs(R,{gap:"2",wrap:!0,children:[e.jsx("span",{children:"Dana King"}),e.jsx(l,{iconOnly:!0,size:"small",emphasis:"ghost","aria-label":"Remove member Dana King",onClick:()=>I(!1),children:e.jsx(F,{"aria-hidden":!0})})]}):e.jsx(l,{emphasis:"tertiary",onClick:()=>I(!0),children:"Invite Dana King"})})]})}const x={args:{headerSurface:"mesh"},render:({headerSurface:n})=>e.jsx("div",{className:"pf-story-table-frame",children:e.jsx(H,{headerSurface:n})}),play:async({canvasElement:n})=>{const o=h(n).getByRole("heading",{name:"New project"}).closest("header"),r=n.querySelector(".pf-creation-page__body");if(!r)throw new Error("Missing creation viewport");await i(o).toHaveAttribute("data-appearance","mesh"),await O.scroll(r,{target:{scrollTop:1}}),await V(()=>i(o).toHaveAttribute("data-appearance","docked")),await O.scroll(r,{target:{scrollTop:0}}),await V(()=>i(o).toHaveAttribute("data-appearance","mesh"))}},f={args:{headerSurface:"docked"},render:x.render},B={render:()=>e.jsx(H,{}),play:async({canvasElement:n})=>{const t=h(n);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients");const a=h(t.getByRole("region",{name:"Project Specs"}));await s.click(a.getByRole("button",{name:"Create new"}));const o=a.getByRole("button",{name:"Done"});await i(o).toHaveAttribute("data-emphasis","secondary"),await s.click(o);const r=a.getByRole("button",{name:"Remove from project"});await i(r).toHaveAttribute("data-intent","action"),await s.click(r),await i(a.getByText(/^No project specs yet/)).toBeVisible(),await s.click(t.getByRole("button",{name:"Remove member Dana King"})),await i(t.queryByText("Dana King")).not.toBeInTheDocument()}},S={render:()=>e.jsx(H,{})};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
}`,...v.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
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
}`,...w.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => <ScrollStepsExample />
}`,...j.parameters?.docs?.source}}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <SetupExample />
}`,...S.parameters?.docs?.source}}};const $t=["Playground","ComponentWorkspace","FormAnatomy","ScrollableSteps","ScrollableStepsAnatomy","MeshHeader","DockedHeader","ProjectSetup","ProjectSetupAnatomy"];export{b as ComponentWorkspace,f as DockedHeader,v as FormAnatomy,x as MeshHeader,y as Playground,B as ProjectSetup,S as ProjectSetupAnatomy,w as ScrollableSteps,j as ScrollableStepsAnatomy,$t as __namedExportsOrder,Yt as default};
