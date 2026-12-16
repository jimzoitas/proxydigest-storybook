import{j as e,r as c}from"./iframe-B0U7VDM3.js";/* empty css                      */import{T as G}from"./index-Vq-FK4k2.js";import{B as d}from"./button-MzWgYscp.js";import{I as u}from"./input-CdKMeQW_.js";import{T as K}from"./textarea-9gVKHhFZ.js";import{S as A,F as R}from"./Text-SEChIl93.js";import{C,a as M,b as g,c as T,d as z,e as P,f as X}from"./index-DK2Wg_lr.js";import{C as N}from"./chef-hat-BzandhUt.js";import{L as U}from"./layers-DJ_wUCC-.js";import{U as Y}from"./upload-a_BrnIeE.js";import{F as $}from"./file-text-D8_Hyx4p.js";import{B as J}from"./book-open-BuPp2nck.js";import{B as l}from"./button-BfRX_DOM.js";import{C as Q}from"./card-2PSh8Baz.js";import{P as Z}from"./plus-BVHN-Yuo.js";import{C as ee}from"./copy-B4ZAa8dE.js";import{X as F}from"./x-xdYwOnrx.js";import{U as te}from"./users-BQs1koeZ.js";import"./preload-helper-PPVm8Dsz.js";import"./combobox-COWvfgA9.js";/* empty css                    */import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./badge-Cj8W--4J.js";import"./useRender-CXtNnCwu.js";import"./useRenderElement-B7KeiO5H.js";import"./search-B4OP2i4U.js";import"./createLucideIcon-Dl6ToLoB.js";import"./input-Ddcy4tCX.js";import"./Input-DEiA6Hef.js";import"./useIsoLayoutEffect-7LM6NWe1.js";import"./useTimeout-c9EwMmcQ.js";import"./useOnMount-DYhbhnNG.js";import"./useSetFieldFocused-7nc_2NUo.js";import"./useBaseUiId-CgR1faIP.js";import"./reason-parts-B5D2EHzm.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CGVyTQZE.js";import"./floating-BNEmHnI0.js";import"./check-BYLPdD2K.js";import"./chevron-down-CES8LEqv.js";import"./useControlled-Uq-dWIr6.js";import"./ListboxSeparator-DkNDQtVh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./FloatingRootStore-Cqtob5Eh.js";import"./useOpenChangeComplete-DYy7dPvv.js";import"./index-DwrNXSD_.js";import"./index-CODxXjWr.js";import"./useAnimationFrame-BxVclzRw.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CYLuF_4S.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-yIfbcfRr.js";import"./with-selector-BzXJIVck.js";import"./useTransitionStatus-AapAxqlv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./useValueAsRef-D7KRNm58.js";import"./getHighlightReason-CI56ulaV.js";import"./getPseudoElementBounds-0k9IIqsQ.js";import"./serializeValue-B8e3iXO-.js";import"./filter-DbIO0F2c.js";import"./stringifyLocale-BMPUsiav.js";import"./useOpenInteractionType-OLHVevLc.js";import"./DirectionContext-B-33kExt.js";import"./useTypeahead-DxyFqxix.js";import"./CompositeList-uqE8kar2.js";import"./useCompositeListItem-Wfsc2anJ.js";import"./useButton-C8kSGF5t.js";import"./inertValue-NFPePxha.js";import"./usePositioner-D8meXAyN.js";import"./useAnchoredPopupScrollLock-C1hNdZdG.js";import"./useInitialLiveRegionTextMutation-1eNP-zhx.js";import"./index-B8k91cqS.js";import"./slot-CBedx7aD.js";import"./Indicator-Be0yf4uI.js";import"./cn-a2cGjBH1.js";import"./Button-DqX1GPOh.js";import"./loader-circle-BzIpY3eb.js";import"./field-presentation-oujLIjej.js";/* empty css                    */import"./useTranslation-_i870O2S.js";import"./page-header-surface-C0-bAWhP.js";import"./stepper-Digt5SQC.js";import"./indicator-pNDQPhYK.js";import"./text-CqRqFdQC.js";import"./tooltip-CuD1TMhF.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CT0WnOVp.js";import"./store-DpcLbiO-.js";import"./safePolygon-DhsLfB6Z.js";import"./useFocus-Dt-yo6ri.js";import"./usePopupHandleStore-D8cjlEEe.js";import"./FloatingPortalLite-7jnK36NE.js";import"./chevron-right-D1fGhInv.js";import"./icon-CWxo2u2O.js";import"./circle-alert-CBFIhCfT.js";import"./empty-state-illustration-BHM0FTJo.js";const{expect:i,fireEvent:O,userEvent:s,waitFor:V,within:h}=__STORYBOOK_MODULE_TEST__;function D({workspace:n=!1}){const[t,a]=c.useState("details"),[o,r]=c.useState("single"),[p,m]=c.useState("");return e.jsx(C,{title:"Create a new recipe",icon:N,width:n?"workspace":"form",activeStep:t,onStepChange:a,steps:[{id:"details",title:"Recipe details",description:"Name and recipe type"},{id:"specs",title:"Recipe specs",description:"Targets and requirements",disabled:!p},{id:"build",title:"Formula & Process",description:"Ingredients and processing",disabled:!p}],actions:e.jsxs(e.Fragment,{children:[e.jsx(d,{variant:"ghost",onClick:()=>{a("details"),m("")},children:"Cancel"}),e.jsx(d,{disabled:!p,onClick:()=>a(t==="details"?"specs":"build"),children:"Continue"})]}),children:n?e.jsx(M,{navigation:e.jsxs(A,{children:[e.jsx(d,{variant:"ghost",children:"Overview"}),e.jsx(d,{variant:"ghost",children:"Dough"}),e.jsx(d,{variant:"ghost",children:"Filling"}),e.jsx(d,{variant:"ghost",children:"Assembly"})]}),children:e.jsx(g,{title:"Dough",icon:N,children:e.jsx(u,{label:"Component name",defaultValue:"Dough"})})}):t==="details"?e.jsxs(A,{children:[e.jsxs(R,{wrap:!0,children:[e.jsx(T,{value:"single",selected:o==="single",onSelect:r,title:"Single recipe",description:"One formula and its processing steps."}),e.jsx(T,{value:"multi",selected:o==="multi",onSelect:r,title:"Multicomponent recipe",description:"Combine recipes and define their assembly."})]}),e.jsx(g,{title:"Recipe details",icon:U,children:e.jsxs(A,{children:[e.jsx(u,{label:"Name",value:p,onChange:E=>m(E.target.value)}),e.jsx(K,{label:"Description"})]})})]}):e.jsx(g,{title:t==="specs"?"Recipe specs":"Formula & Process",children:e.jsx("p",{children:"The application supplies its specification or formula editor here."})})})}const Yt={title:"Patterns/Creation Page",component:C,args:{title:"Create a new recipe",children:null},parameters:{layout:"fullscreen",docs:{description:{component:"Shared creation shell with one action header, numbered step navigation, a constrained form, and an optional component workspace. Callers own data, validation and saving; nested controls keep their own tokens."}}},render:()=>e.jsx(D,{})},y={play:async({canvasElement:n})=>{const t=h(n),a=h(t.getByRole("navigation",{name:"Creation steps"})),o=a.getByRole("button",{name:"Recipe specs"});i(o).toBeDisabled(),i(t.getByRole("button",{name:"Continue"})).toBeDisabled(),await s.type(t.getByRole("textbox",{name:"Name"}),"Example recipe"),await s.click(t.getByRole("button",{name:/^Multicomponent recipe/})),await s.click(t.getByRole("button",{name:"Continue"})),i(t.getByRole("heading",{name:"Recipe specs"})).toBeVisible(),i(o).toHaveAttribute("aria-current","step");const r=a.getByRole("button",{name:"Recipe details"});i(r).toHaveAccessibleDescription(/completed/i),await s.click(r),i(t.getByRole("textbox",{name:"Name"})).toHaveValue("Example recipe")}},b={render:()=>e.jsx(D,{workspace:!0})},v={render:()=>e.jsx(D,{})},_=[{id:"batch",title:"Batch details",description:"Name and tags"},{id:"documents",title:"Ingredients and documents",description:"Names and source files"},{id:"enrichment",title:"Enrichment settings",description:"Choose ingredients"},{id:"review",title:"Ingredient details",description:"Review recorded values",disabled:!0},{id:"import",title:"Ready to ingest",description:"Confirm the batch",disabled:!0}];function L(){const[n,t]=c.useState("enrichment"),[a,o]=c.useState(["Spring"]);return e.jsx(C,{title:"Ingredient import",stepLayout:"scroll",icon:Y,iconAppearance:"filled",headingLayout:n==="batch"?"default":"fields",headingContent:n==="batch"?void 0:e.jsx(z,{primary:e.jsx(u,{"aria-label":"Batch name",defaultValue:"Spring ingredients"}),secondary:e.jsx(G,{label:"Batch tags",value:a,onChange:o,createLabel:r=>"Create "+r,removeLabel:r=>"Remove "+r,placeholder:"Add tag",appearance:"borderless"}),action:null}),steps:_,activeStep:n,onStepChange:t,width:"workspace",children:e.jsx(g,{title:_.find(r=>r.id===n)?.title??"",children:n==="batch"&&e.jsx(u,{label:"Batch name",defaultValue:"Spring ingredients"})})})}const w={globals:{viewport:{value:"mobile1",isRotated:!1}},render:()=>e.jsx(L,{}),play:async({canvasElement:n})=>{const t=h(h(n).getByRole("navigation",{name:"Creation steps"}));await i(t.getByRole("button",{name:"Enrichment settings"})).toHaveAttribute("aria-current","step"),await i(t.getByRole("button",{name:"Ready to ingest"})).toBeDisabled();const a=t.getByRole("button",{name:"Ingredients and documents"});await s.click(a),await i(a).toHaveAttribute("aria-current","step")}},j={render:()=>e.jsx(L,{})};function H({headerSurface:n}){const[t,a]=c.useState(!0),[o,r]=c.useState(!0),[p,m]=c.useState(null),[E,k]=c.useState(!1),[q,I]=c.useState(!0);return e.jsxs(C,{title:"New project",headerSurface:n,icon:U,iconAppearance:"filled",actions:e.jsx(l,{children:"Create project"}),children:[e.jsx(g,{title:"Basic Information",icon:$,appearance:"setup",compact:!0,iconTone:"info",contentAlign:"title",children:e.jsx(u,{label:"Name"})}),e.jsxs(g,{title:"Guidelines",icon:J,appearance:"setup",compact:!0,iconTone:"purple",children:[e.jsx(P,{title:"AI instructions",description:"Standing guidance for this project.",open:t,onOpenChange:a,children:e.jsx(M,{heading:e.jsx(u,{"aria-label":"Draft title",defaultValue:"Project guidance"}),actions:e.jsx(l,{emphasis:"secondary",onClick:()=>a(!1),children:"Done"}),navigationLabel:"Sections",sticky:!0,navigation:e.jsx(d,{type:"button",variant:"ghost",children:"General"}),children:e.jsx(K,{label:"Instruction"})})}),e.jsx(P,{title:"Project Specs",description:"Starting targets for new recipes.",open:o,onOpenChange:r,children:p===null?e.jsx(Q,{appearance:"flat",surface:"muted",children:e.jsx(X,{illustration:"specifications",description:"No project specs yet. Create new specs or copy an existing set.",actions:e.jsxs(e.Fragment,{children:[e.jsxs(l,{emphasis:"tertiary",onClick:()=>{m("Project specs"),k(!0)},children:[e.jsx(Z,{"aria-hidden":!0}),"Create new"]}),e.jsxs(l,{emphasis:"tertiary",onClick:()=>m("Oat drink specs"),children:[e.jsx(ee,{"aria-hidden":!0}),"Copy existing"]})]})})}):E?e.jsxs(R,{gap:"2",wrap:!0,children:[e.jsx(u,{"aria-label":"Project Specs title",value:p,onChange:W=>m(W.target.value)}),e.jsx(l,{emphasis:"secondary",disabled:!p.trim(),onClick:()=>k(!1),children:"Done"})]}):e.jsxs(R,{gap:"2",wrap:!0,children:[e.jsx("span",{children:p}),e.jsx(l,{emphasis:"tertiary",onClick:()=>k(!0),children:"Edit"}),e.jsxs(l,{emphasis:"ghost",onClick:()=>m(null),children:[e.jsx(F,{"aria-hidden":!0}),"Remove from project"]})]})})]}),e.jsx(g,{title:"Access",icon:te,appearance:"setup",compact:!0,iconTone:"teal",contentAlign:"title",children:q?e.jsxs(R,{gap:"2",wrap:!0,children:[e.jsx("span",{children:"Dana King"}),e.jsx(l,{iconOnly:!0,size:"small",emphasis:"ghost","aria-label":"Remove member Dana King",onClick:()=>I(!1),children:e.jsx(F,{"aria-hidden":!0})})]}):e.jsx(l,{emphasis:"tertiary",onClick:()=>I(!0),children:"Invite Dana King"})})]})}const x={args:{headerSurface:"mesh"},render:({headerSurface:n})=>e.jsx("div",{className:"pf-story-table-frame",children:e.jsx(H,{headerSurface:n})}),play:async({canvasElement:n})=>{const o=h(n).getByRole("heading",{name:"New project"}).closest("header"),r=n.querySelector(".pf-creation-page__body");if(!r)throw new Error("Missing creation viewport");await i(o).toHaveAttribute("data-appearance","mesh"),await O.scroll(r,{target:{scrollTop:1}}),await V(()=>i(o).toHaveAttribute("data-appearance","docked")),await O.scroll(r,{target:{scrollTop:0}}),await V(()=>i(o).toHaveAttribute("data-appearance","mesh"))}},f={args:{headerSurface:"docked"},render:x.render},B={render:()=>e.jsx(H,{}),play:async({canvasElement:n})=>{const t=h(n);await s.type(t.getByRole("textbox",{name:"Instruction"}),"Use approved ingredients"),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.queryByRole("textbox",{name:"Instruction"})).not.toBeInTheDocument(),await s.click(t.getByRole("button",{name:"AI instructions"})),i(t.getByRole("textbox",{name:"Instruction"})).toHaveValue("Use approved ingredients");const a=h(t.getByRole("region",{name:"Project Specs"}));await s.click(a.getByRole("button",{name:"Create new"}));const o=a.getByRole("button",{name:"Done"});await i(o).toHaveAttribute("data-emphasis","secondary"),await s.click(o);const r=a.getByRole("button",{name:"Remove from project"});await i(r).toHaveAttribute("data-intent","action"),await s.click(r),await i(a.getByText(/^No project specs yet/)).toBeVisible(),await s.click(t.getByRole("button",{name:"Remove member Dana King"})),await i(t.queryByText("Dana King")).not.toBeInTheDocument()}},S={render:()=>e.jsx(H,{})};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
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
