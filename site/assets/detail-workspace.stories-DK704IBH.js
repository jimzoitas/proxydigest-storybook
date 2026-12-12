import{j as e,r as h}from"./iframe-DdmS-fNz.js";import{c as P}from"./cn-M6QGW1UD.js";import{T as l}from"./text-6CFTRH_V.js";import{S as X}from"./separator-Ca99nktg.js";import{C as v,a as w,b as y,d as j}from"./card-BxAn03Iv.js";import{I as L}from"./input-Cn-LTbd_.js";import{B as m}from"./button-05KfsINF.js";import{S as Z}from"./settings-D13o9qn9.js";import{I as $}from"./image-DV5spLQV.js";import{T as ee,c as k,e as ae,a as M,b as N}from"./tabs-COMfdNUX.js";import{D as te}from"./detail-workspace-split-C8p1EfnI.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./useRender-DRNtooV5.js";import"./useRenderElement-BMpJ4-5r.js";import"./Separator-CPyWxHU5.js";/* empty css                    */import"./Input-CGd9pC6t.js";import"./useIsoLayoutEffect-nsFW-ifx.js";import"./useTimeout-DwSALQWL.js";import"./useOnMount--sR7I9EZ.js";import"./useSetFieldFocused-DgdPNaW6.js";import"./useBaseUiId-B7-HydOK.js";import"./reason-parts-DEDLZVwP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-Caa-4-pt.js";import"./indicator-D-zQQ7-w.js";import"./Button-D8YUXeYk.js";import"./useButton-BXd4vNVj.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./loader-circle-RMskxaMV.js";import"./createLucideIcon-sZc0XTcT.js";import"./icon-DSZ-AyaJ.js";import"./arrow-right-DDLXy-Jl.js";import"./dot-C98AYcsf.js";import"./TabsList-MxAPbSwf.js";import"./useControlled-C0KEhUbQ.js";import"./CompositeList-Dt3fHjc_.js";import"./useCompositeListItem-DE_lbDqt.js";import"./owner-CvMgaIeV.js";import"./CompositeRoot-CZt6af-q.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-YCngWWIw.js";import"./useCompositeItem-DoxRFD2-.js";import"./inertValue-DkJS263h.js";import"./useOpenChangeComplete-DnMIqHce.js";import"./index-BrZxfEcW.js";import"./index-9ewbYbSk.js";import"./useAnimationFrame-BxQCaqRs.js";import"./useTransitionStatus-rFGGVKUU.js";import"./resizable-DDVrScse.js";import"./react-resizable-panels.browser-D89OhMyE.js";import"./grip-vertical-D2GIL1xV.js";const i=t=>t!=null&&t!==!1;function V({header:t,navigation:a,secondaryNavigation:n,navigationSeparator:s=!0,stickyNavigation:x=!1,surface:p="transparent",children:u,footer:g,panel:d,panelLabel:K,className:f,...H}){const q=i(a)||i(n);return e.jsxs("div",{className:P("pf-detail-workspace",f),"data-surface":p,...H,children:[e.jsx("header",{className:"pf-detail-workspace__header",children:t}),q&&e.jsxs("div",{className:"pf-detail-workspace__navigation","data-sticky":x?"true":void 0,children:[i(a)&&e.jsx("div",{className:"pf-detail-workspace__navigation-row",children:a}),i(n)&&e.jsx("div",{className:"pf-detail-workspace__navigation-row",children:n}),s&&e.jsx(X,{})]}),e.jsxs("div",{className:"pf-detail-workspace__body","data-supporting-panel":i(d)?"present":void 0,children:[e.jsxs("div",{className:"pf-detail-workspace__main",children:[e.jsx("div",{className:"pf-detail-workspace__content",children:u}),i(g)&&e.jsx("div",{className:"pf-detail-workspace__footer",children:g})]}),i(d)&&e.jsx("aside",{className:"pf-detail-workspace__panel","aria-label":K,children:d})]})]})}function W({media:t,eyebrow:a,title:n,description:s,descriptionExpanded:x,descriptionActions:p,actions:u,className:g,...d}){return e.jsxs("div",{className:P("pf-detail-workspace-heading",g),...d,children:[e.jsxs("div",{className:"pf-detail-workspace-heading__identity",children:[i(t)&&e.jsx("div",{className:"pf-detail-workspace-heading__media",children:t}),e.jsxs("div",{className:"pf-detail-workspace-heading__copy",children:[i(a)&&e.jsx(l,{variant:"caption",tone:"muted",render:e.jsx("div",{}),children:a}),e.jsx(l,{variant:"title",render:e.jsx("h1",{"data-pf-button-reveal-group":""}),children:n}),(i(s)||i(p))&&e.jsxs("div",{"data-pf-button-reveal-group":"",children:[i(s)&&e.jsx("div",{className:"pf-detail-workspace-heading__description","data-expanded":typeof s=="string"?x:void 0,children:e.jsx(l,{render:typeof s=="string"?e.jsx("span",{}):e.jsx("div",{}),tone:"muted",children:s})}),i(p)&&e.jsx("div",{className:"pf-detail-workspace-heading__description-actions",children:p})]})]})]}),i(u)&&e.jsx("div",{className:"pf-detail-workspace-heading__actions",children:u})]})}function G({columns:t=2,className:a,...n}){return e.jsx("div",{className:P("pf-detail-workspace-grid",a),"data-columns":t,...n})}function U({children:t,actions:a,className:n,...s}){return e.jsxs("div",{className:P("pf-detail-workspace-toolbar",n),...s,children:[e.jsx("div",{className:"pf-detail-workspace-toolbar__content",children:t}),i(a)&&e.jsx("div",{className:"pf-detail-workspace-toolbar__actions",children:a})]})}V.__docgenInfo={description:`Entity workspace shell. It owns page insets, region arrangement and scrolling;
nested controls and patterns retain their own presentation and behavior.`,methods:[],displayName:"DetailWorkspace",props:{header:{required:!0,tsType:{name:"ReactNode"},description:"Entity identity, metadata and page-level actions."},navigation:{required:!1,tsType:{name:"ReactNode"},description:"Primary workspace navigation, composed from the shared Tabs or links."},secondaryNavigation:{required:!1,tsType:{name:"ReactNode"},description:"Navigation within the selected primary section."},navigationSeparator:{required:!1,tsType:{name:"boolean"},description:"Set to false when the last navigation row supplies its own divider.",defaultValue:{value:"true",computed:!1}},stickyNavigation:{required:!1,tsType:{name:"boolean"},description:"Keep both navigation tiers at the top of this layout's scrolling region.",defaultValue:{value:"false",computed:!1}},surface:{required:!1,tsType:{name:"union",raw:'"transparent" | "canvas"',elements:[{name:"literal",value:'"transparent"'},{name:"literal",value:'"canvas"'}]},description:"Opt into the owned workspace canvas; transparent preserves the existing host surface.",defaultValue:{value:'"transparent"',computed:!1}},children:{required:!0,tsType:{name:"ReactNode"},description:"The selected section's content. The host owns its state and data."},footer:{required:!1,tsType:{name:"ReactNode"},description:"A next action, workflow summary or other content following the main region."},panel:{required:!1,tsType:{name:"ReactNode"},description:"Supporting content. It follows the main content at narrow widths."},panelLabel:{required:!1,tsType:{name:"string"},description:"Accessible name when the supporting panel is present."}}};W.__docgenInfo={description:"Identity and actions for a detail workspace; the host supplies editing controls.",methods:[],displayName:"DetailWorkspaceHeader",props:{media:{required:!1,tsType:{name:"ReactNode"},description:""},eyebrow:{required:!1,tsType:{name:"ReactNode"},description:""},title:{required:!0,tsType:{name:"ReactNode"},description:"The page's only level-one heading. An editable control may be supplied."},description:{required:!1,tsType:{name:"ReactNode"},description:""},descriptionExpanded:{required:!1,tsType:{name:"boolean"},description:"Plain-string descriptions can be collapsed to one line without losing their text."},descriptionActions:{required:!1,tsType:{name:"ReactNode"},description:"Description actions stay reachable outside the optionally collapsed text."},actions:{required:!1,tsType:{name:"ReactNode"},description:""}}};G.__docgenInfo={description:"Responsive equal-column regions; children retain their component ownership.",methods:[],displayName:"DetailWorkspaceGrid",props:{columns:{required:!1,tsType:{name:"union",raw:"1 | 2 | 3",elements:[{name:"literal",value:"1"},{name:"literal",value:"2"},{name:"literal",value:"3"}]},description:"",defaultValue:{value:"2",computed:!1}}}};U.__docgenInfo={description:"Keeps section navigation and its actions together, wrapping on narrow screens.",methods:[],displayName:"DetailWorkspaceToolbar",props:{actions:{required:!1,tsType:{name:"ReactNode"},description:""}}};const{expect:r,userEvent:c,within:I}=__STORYBOOK_MODULE_TEST__;function ne({title:t,description:a,showSecondaryNavigation:n,showFooter:s,showPanel:x,collapsibleDescription:p,longSections:u,...g}){const[d,K]=h.useState("Workbench"),[f,H]=h.useState("Overview"),[q,O]=h.useState(""),[Y,J]=h.useState(""),[F,Q]=h.useState(!1);return e.jsxs(V,{...g,"data-testid":"detail-workspace-example",header:e.jsx(W,{media:e.jsx(m,{iconOnly:!0,emphasis:"ghost","aria-label":"Change project image",onClick:()=>O("Image action selected"),children:e.jsx($,{})}),title:t,description:a,descriptionExpanded:p?F:void 0,descriptionActions:p?e.jsx(m,{emphasis:"link",size:"small","aria-expanded":F,onClick:()=>Q(o=>!o),children:F?"Show less":"Show more"}):void 0,actions:e.jsxs(e.Fragment,{children:[e.jsx(l,{variant:"body-compact",children:"0 of 4 milestones complete"}),e.jsx(m,{iconOnly:!0,emphasis:"secondary","aria-label":"Project settings",onClick:()=>O("Settings action selected"),children:e.jsx(Z,{})})]})}),navigation:e.jsx("nav",{"aria-label":"Workspace sections",className:"pf-detail-workspace-story-navigation",children:["Workbench","Knowledge"].map(o=>e.jsx(m,{emphasis:d===o?"secondary":"ghost","aria-current":d===o?"page":void 0,onClick:()=>K(o),children:o},o))}),secondaryNavigation:n?e.jsx("nav",{"aria-label":"Section views",className:"pf-detail-workspace-story-navigation",children:["Overview","Items"].map(o=>e.jsx(m,{emphasis:f===o?"secondary":"ghost","aria-current":f===o?"page":void 0,onClick:()=>H(o),children:o},o))}):void 0,footer:s?e.jsxs(v,{children:[e.jsx(w,{children:e.jsx(y,{render:e.jsx("h2",{}),children:"Next step"})}),e.jsxs(j,{children:[e.jsx(l,{children:"Add the first input to begin this project."}),e.jsx(m,{onClick:()=>O("Input action selected"),children:"Open inputs"})]})]}):void 0,panel:x?e.jsxs(v,{children:[e.jsx(w,{children:e.jsx(y,{render:e.jsx("h2",{}),children:"Activity"})}),e.jsx(j,{children:e.jsx(l,{children:"No activity yet."})})]}):void 0,panelLabel:"Supporting activity",children:[e.jsxs(v,{children:[e.jsx(w,{children:e.jsxs(y,{render:e.jsx("h2",{}),children:[d,": ",f]})}),e.jsxs(j,{children:[e.jsx(l,{children:"This fixture demonstrates the shell's real slots. Its actions remain local to the example."}),e.jsx(L,{"aria-label":"Working note",placeholder:"Enter a working note",value:Y,onChange:o=>J(o.target.value)}),e.jsx(l,{role:"status",children:q})]})]}),u&&Array.from({length:8},(o,z)=>e.jsxs(v,{children:[e.jsx(w,{children:e.jsxs(y,{render:e.jsx("h2",{}),children:["Workspace section ",z+1]})}),e.jsx(j,{children:e.jsx(l,{children:"Additional local example content makes the workspace scroll so both navigation tiers can remain reachable."})})]},z))]})}const ca={title:"Design System Package/Layouts/DetailWorkspace",component:ne,subcomponents:{DetailWorkspace:V,DetailWorkspaceHeader:W},parameters:{layout:"fullscreen",controls:{include:["title","description","showSecondaryNavigation","showFooter","showPanel","collapsibleDescription","stickyNavigation","longSections"]},docs:{description:{component:"Entity detail shell with header, two optional navigation tiers, content, footer and supporting panel slots. The actual shared implementation composes Text and Separator; the host supplies data, controls and behavior. See detail-workspace/README.md for ownership, anatomy and accessibility contracts."}}},args:{title:"Diffuse Test Project",description:"Project context and development work in one place.",showSecondaryNavigation:!0,showFooter:!0,showPanel:!1,collapsibleDescription:!1,stickyNavigation:!1,surface:"transparent",longSections:!1},argTypes:{title:{control:"text"},description:{control:"text"},showSecondaryNavigation:{control:"boolean"},showFooter:{control:"boolean"},showPanel:{control:"boolean"},collapsibleDescription:{control:"boolean"},stickyNavigation:{control:"boolean"},surface:{control:"select",options:["transparent","canvas"]},longSections:{control:"boolean"}}},S={},R={args:{showPanel:!0}},T={args:{title:"A long project name that remains readable alongside its actions and supporting context",description:"A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",showPanel:!0}},B={decorators:[t=>e.jsx("div",{className:"pf-detail-workspace-story-narrow",children:e.jsx(t,{})})],args:{showPanel:!0}},b={play:async({canvasElement:t})=>{const a=I(t);await c.type(a.getByRole("textbox",{name:"Working note"}),"Keep my note"),await c.click(a.getByRole("button",{name:"Knowledge"})),await c.click(a.getByRole("button",{name:"Items"})),await r(a.getByRole("heading",{name:"Knowledge: Items"})).toBeVisible(),await r(a.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note"),await c.click(a.getByRole("button",{name:"Project settings"})),await r(a.getByRole("status")).toHaveTextContent("Settings action selected")}},_={args:{surface:"canvas",stickyNavigation:!0},parameters:{docs:{description:{story:"The layout and its pinned navigation use the same owned canvas role. Nested Cards retain their own public appearance; the default layout remains transparent. Switch the global light/dark scheme to inspect the actual shared surface."}}},play:b.play},E={decorators:[t=>e.jsx("div",{className:"pf-detail-workspace-story-centered-host",children:e.jsx(t,{})})],parameters:{docs:{description:{story:"The real workspace establishes start alignment even when its host centers text. Nested components retain their own intentional alignment. This matches the shared Project and Concept header composition."}}}},C={args:{collapsibleDescription:!0,description:"A project description remains complete in the document while the collapsed header shows one line. The action stays outside the clipped region, so it remains reachable at narrow widths. Expand to read all the context and collapse again without changing the saved description."},play:async({canvasElement:t})=>{const a=I(t),n=a.getByRole("button",{name:"Show more"});await r(n).toHaveAttribute("aria-expanded","false"),await c.click(n),await r(a.getByRole("button",{name:"Show less"})).toHaveAttribute("aria-expanded","true"),await c.click(a.getByRole("button",{name:"Show less"})),await r(a.getByRole("button",{name:"Show more"})).toHaveAttribute("aria-expanded","false")}},D={args:{stickyNavigation:!0,longSections:!0},decorators:[t=>e.jsx("div",{className:"pf-detail-workspace-story-scroll",children:e.jsx(t,{})})],play:async({canvasElement:t})=>{const a=I(t);await c.type(a.getByRole("textbox",{name:"Working note"}),"Keep my note while scrolling"),a.getByTestId("detail-workspace-example").scrollTop=500,await c.click(a.getByRole("button",{name:"Knowledge"})),await r(a.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note while scrolling"),await r(a.getByRole("heading",{name:"Knowledge: Overview"})).toBeVisible()}};function se(){const[t,a]=h.useState("Oat flakes");return e.jsx(L,{"aria-label":"Ingredient draft",value:t,onChange:n=>a(n.target.value)})}function oe(){const[t,a]=h.useState("formula"),n=t==="report"||t==="label";return e.jsx(ee,{appearance:"filled-pill",intent:"secondary",value:t,onValueChange:s=>{typeof s=="string"&&a(s)},children:e.jsxs(V,{surface:"canvas",header:e.jsx(W,{title:"Multi-component recipe"}),navigationSeparator:!1,navigation:e.jsx(ae,{label:"Recipe areas",areas:[{value:"formulation",label:"Formulation"},{value:"analytics",label:"Analytics"}],area:n?"analytics":"formulation",onAreaChange:s=>a(s==="analytics"?"report":"formula"),children:n?e.jsxs(M,{"aria-label":"Analytics",children:[e.jsx(N,{value:"report",children:"Nutritional"}),e.jsx(N,{value:"label",children:"Label"})]},"analytics"):e.jsxs(M,{"aria-label":"Formulation",children:[e.jsx(N,{value:"formula",children:"Formula & Process"}),e.jsx(N,{value:"targets",children:"Recipe targets"})]},"formulation")}),children:[e.jsx(k,{value:"formula",flush:!0,keepMounted:!0,children:e.jsx(te,{density:"dense",label:"Formula and processing workspace",resizeLabel:"Resize formula and processing sections",primary:e.jsx(se,{}),secondary:e.jsx(L,{"aria-label":"Processing draft",defaultValue:"Mix"})})}),e.jsx(k,{value:"targets",flush:!0,children:e.jsxs(G,{children:[e.jsx(v,{children:e.jsx(w,{children:e.jsx(y,{children:"Ingredients"})})}),e.jsx(v,{children:e.jsx(w,{children:e.jsx(y,{children:"Process"})})})]})}),e.jsx(k,{value:"report",flush:!0,children:e.jsx(U,{actions:e.jsx(m,{emphasis:"secondary",onClick:()=>a("label"),children:"View label"}),children:e.jsx(l,{children:"Nutrient summary"})})}),e.jsx(k,{value:"label",flush:!0,children:"Nutrition Facts"})]})})}const A={render:()=>e.jsx(oe,{}),play:async({canvasElement:t})=>{const a=I(t),n=a.getByRole("textbox",{name:"Ingredient draft"});n.focus(),await c.keyboard("{End} 100 g"),await r(n).toHaveValue("Oat flakes 100 g"),await c.click(a.getByRole("tab",{name:"Analytics"})),await c.click(a.getByRole("button",{name:"View label"})),await r(a.getByText("Nutrition Facts")).toBeVisible(),await c.click(a.getByRole("tab",{name:"Formulation"})),await r(n).toBeVisible(),await r(n).toHaveValue("Oat flakes 100 g")}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:"{}",...S.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    showPanel: true
  }
}`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    title: "A long project name that remains readable alongside its actions and supporting context",
    description: "A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",
    showPanel: true
  }
}`,...T.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-detail-workspace-story-narrow">
        <Story />
      </div>],
  args: {
    showPanel: true
  }
}`,...B.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox", {
      name: "Working note"
    }), "Keep my note");
    await userEvent.click(canvas.getByRole("button", {
      name: "Knowledge"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "Items"
    }));
    await expect(canvas.getByRole("heading", {
      name: "Knowledge: Items"
    })).toBeVisible();
    await expect(canvas.getByRole("textbox", {
      name: "Working note"
    })).toHaveValue("Keep my note");
    await userEvent.click(canvas.getByRole("button", {
      name: "Project settings"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Settings action selected");
  }
}`,...b.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    surface: "canvas",
    stickyNavigation: true
  },
  parameters: {
    docs: {
      description: {
        story: "The layout and its pinned navigation use the same owned canvas role. Nested Cards retain their own public appearance; the default layout remains transparent. Switch the global light/dark scheme to inspect the actual shared surface."
      }
    }
  },
  play: NavigationKeepsDraft.play
}`,..._.parameters?.docs?.source}}};E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-detail-workspace-story-centered-host">
        <Story />
      </div>],
  parameters: {
    docs: {
      description: {
        story: "The real workspace establishes start alignment even when its host centers text. Nested components retain their own intentional alignment. This matches the shared Project and Concept header composition."
      }
    }
  }
}`,...E.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    collapsibleDescription: true,
    description: "A project description remains complete in the document while the collapsed header shows one line. The action stays outside the clipped region, so it remains reachable at narrow widths. Expand to read all the context and collapse again without changing the saved description."
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const expand = canvas.getByRole("button", {
      name: "Show more"
    });
    await expect(expand).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(expand);
    await expect(canvas.getByRole("button", {
      name: "Show less"
    })).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(canvas.getByRole("button", {
      name: "Show less"
    }));
    await expect(canvas.getByRole("button", {
      name: "Show more"
    })).toHaveAttribute("aria-expanded", "false");
  }
}`,...C.parameters?.docs?.source}}};D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    stickyNavigation: true,
    longSections: true
  },
  decorators: [Story => <div className="pf-detail-workspace-story-scroll">
        <Story />
      </div>],
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole("textbox", {
      name: "Working note"
    }), "Keep my note while scrolling");
    canvas.getByTestId("detail-workspace-example").scrollTop = 500;
    await userEvent.click(canvas.getByRole("button", {
      name: "Knowledge"
    }));
    await expect(canvas.getByRole("textbox", {
      name: "Working note"
    })).toHaveValue("Keep my note while scrolling");
    await expect(canvas.getByRole("heading", {
      name: "Knowledge: Overview"
    })).toBeVisible();
  }
}`,...D.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <RecipeDetailExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const draft = canvas.getByRole("textbox", {
      name: "Ingredient draft"
    });
    draft.focus();
    await userEvent.keyboard("{End} 100 g");
    await expect(draft).toHaveValue("Oat flakes 100 g");
    await userEvent.click(canvas.getByRole("tab", {
      name: "Analytics"
    }));
    await userEvent.click(canvas.getByRole("button", {
      name: "View label"
    }));
    await expect(canvas.getByText("Nutrition Facts")).toBeVisible();
    await userEvent.click(canvas.getByRole("tab", {
      name: "Formulation"
    }));
    await expect(draft).toBeVisible();
    await expect(draft).toHaveValue("Oat flakes 100 g");
  }
}`,...A.parameters?.docs?.source}}};const la=["Playground","WithSupportingPanel","LongContent","Narrow","NavigationKeepsDraft","CanvasSurface","CenteredHost","CollapsibleDescription","StickyNavigation","RecipeComposition"];export{_ as CanvasSurface,E as CenteredHost,C as CollapsibleDescription,T as LongContent,B as Narrow,b as NavigationKeepsDraft,S as Playground,A as RecipeComposition,D as StickyNavigation,R as WithSupportingPanel,la as __namedExportsOrder,ca as default};
