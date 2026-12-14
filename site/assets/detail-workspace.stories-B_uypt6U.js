import{j as e,r as l}from"./iframe-DPaEzrMo.js";import{D as A,a as P,b as Y,c as q}from"./detail-workspace-s9BE0Pq-.js";import{C as d,a as m,b as h,d as g}from"./card-BJ96Ra2u.js";import{T as i}from"./text-imJTwJpi.js";import{I as V}from"./input-BuOsKT1t.js";import{B as c}from"./button-NqDHUb7V.js";import{S as J}from"./settings-CTgKwDjC.js";import{I as Q}from"./image-DW9qutLk.js";import{T as X,c as v,e as Z,a as K,b as y}from"./tabs-CafPg1oI.js";import{D as $}from"./detail-workspace-split-sUkXadXi.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./separator-DkBjmbeV.js";import"./Separator-BTdG9IyV.js";import"./useRenderElement-CzBTMrVL.js";import"./useRender-BKBvUHTq.js";/* empty css                    */import"./Input-xjqnJlNx.js";import"./useIsoLayoutEffect-rhUGIzHj.js";import"./useTimeout-8HAifabT.js";import"./useOnMount-DD-hxsCY.js";import"./useSetFieldFocused-omHOk2Sp.js";import"./useBaseUiId-B_fGnev6.js";import"./reason-parts-D0OCKYtD.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-D8Fa4_kB.js";import"./indicator-CaxXxjlT.js";import"./Button-CtqfX3Z5.js";import"./useButton-BcysyLJh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./loader-circle-HGgp5TZB.js";import"./createLucideIcon-BUKqAUcn.js";import"./icon-nI-2_x0u.js";import"./arrow-right-DJ4T2apH.js";import"./dot-BVskzK1W.js";import"./TabsList-BSh5krpF.js";import"./useControlled-Br8Ghq1M.js";import"./CompositeList-DZtzXdXC.js";import"./useCompositeListItem-DLuNV0gu.js";import"./owner-CvMgaIeV.js";import"./CompositeRoot-CV9eUk5h.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-BKURTUlF.js";import"./useCompositeItem-CDlLX6da.js";import"./inertValue-BrA86y3Z.js";import"./useOpenChangeComplete-CMFvBmYv.js";import"./index-CL9PZhoh.js";import"./index-DsHS2ARA.js";import"./useAnimationFrame-DW6jE8Sh.js";import"./useTransitionStatus-CEjBXVWN.js";import"./resizable-CohtxheT.js";import"./react-resizable-panels.browser-DuheR3ZH.js";import"./grip-vertical-B5rcB_AL.js";const{expect:s,userEvent:r,within:E}=__STORYBOOK_MODULE_TEST__;function ee({title:t,description:a,showSecondaryNavigation:o,showFooter:p,showPanel:I,collapsibleDescription:W,longSections:O,...F}){const[N,_]=l.useState("Workbench"),[C,L]=l.useState("Overview"),[z,T]=l.useState(""),[M,G]=l.useState(""),[D,U]=l.useState(!1);return e.jsxs(P,{...F,"data-testid":"detail-workspace-example",header:e.jsx(A,{media:e.jsx(c,{iconOnly:!0,emphasis:"ghost","aria-label":"Change project image",onClick:()=>T("Image action selected"),children:e.jsx(Q,{})}),title:t,description:a,descriptionExpanded:W?D:void 0,descriptionActions:W?e.jsx(c,{emphasis:"link",size:"small","aria-expanded":D,onClick:()=>U(n=>!n),children:D?"Show less":"Show more"}):void 0,actions:e.jsxs(e.Fragment,{children:[e.jsx(i,{variant:"body-compact",children:"0 of 4 milestones complete"}),e.jsx(c,{iconOnly:!0,emphasis:"secondary","aria-label":"Project settings",onClick:()=>T("Settings action selected"),children:e.jsx(J,{})})]})}),navigation:e.jsx("nav",{"aria-label":"Workspace sections",className:"pf-detail-workspace-story-navigation",children:["Workbench","Knowledge"].map(n=>e.jsx(c,{emphasis:N===n?"secondary":"ghost","aria-current":N===n?"page":void 0,onClick:()=>_(n),children:n},n))}),secondaryNavigation:o?e.jsx("nav",{"aria-label":"Section views",className:"pf-detail-workspace-story-navigation",children:["Overview","Items"].map(n=>e.jsx(c,{emphasis:C===n?"secondary":"ghost","aria-current":C===n?"page":void 0,onClick:()=>L(n),children:n},n))}):void 0,footer:p?e.jsxs(d,{children:[e.jsx(m,{children:e.jsx(h,{render:e.jsx("h2",{}),children:"Next step"})}),e.jsxs(g,{children:[e.jsx(i,{children:"Add the first input to begin this project."}),e.jsx(c,{onClick:()=>T("Input action selected"),children:"Open inputs"})]})]}):void 0,panel:I?e.jsxs(d,{children:[e.jsx(m,{children:e.jsx(h,{render:e.jsx("h2",{}),children:"Activity"})}),e.jsx(g,{children:e.jsx(i,{children:"No activity yet."})})]}):void 0,panelLabel:"Supporting activity",children:[e.jsxs(d,{children:[e.jsx(m,{children:e.jsxs(h,{render:e.jsx("h2",{}),children:[N,": ",C]})}),e.jsxs(g,{children:[e.jsx(i,{children:"This fixture demonstrates the shell's real slots. Its actions remain local to the example."}),e.jsx(V,{"aria-label":"Working note",placeholder:"Enter a working note",value:M,onChange:n=>G(n.target.value)}),e.jsx(i,{role:"status",children:z})]})]}),O&&Array.from({length:8},(n,H)=>e.jsxs(d,{children:[e.jsx(m,{children:e.jsxs(h,{render:e.jsx("h2",{}),children:["Workspace section ",H+1]})}),e.jsx(g,{children:e.jsx(i,{children:"Additional local example content makes the workspace scroll so both navigation tiers can remain reachable."})})]},H))]})}const ra={title:"Design System Package/Layouts/DetailWorkspace",component:ee,subcomponents:{DetailWorkspace:P,DetailWorkspaceHeader:A},parameters:{layout:"fullscreen",controls:{include:["title","description","showSecondaryNavigation","showFooter","showPanel","collapsibleDescription","stickyNavigation","longSections"]},docs:{description:{component:"Entity detail shell with header, two optional navigation tiers, content, footer and supporting panel slots. The actual shared implementation composes Text and Separator; the host supplies data, controls and behavior. See detail-workspace/README.md for ownership, anatomy and accessibility contracts."}}},args:{title:"Diffuse Test Project",description:"Project context and development work in one place.",showSecondaryNavigation:!0,showFooter:!0,showPanel:!1,collapsibleDescription:!1,stickyNavigation:!1,surface:"transparent",longSections:!1},argTypes:{title:{control:"text"},description:{control:"text"},showSecondaryNavigation:{control:"boolean"},showFooter:{control:"boolean"},showPanel:{control:"boolean"},collapsibleDescription:{control:"boolean"},stickyNavigation:{control:"boolean"},surface:{control:"select",options:["transparent","canvas"]},longSections:{control:"boolean"}}},x={},w={args:{showPanel:!0}},b={args:{title:"A long project name that remains readable alongside its actions and supporting context",description:"A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",showPanel:!0}},f={decorators:[t=>e.jsx("div",{className:"pf-detail-workspace-story-narrow",children:e.jsx(t,{})})],args:{showPanel:!0}},u={play:async({canvasElement:t})=>{const a=E(t);await r.type(a.getByRole("textbox",{name:"Working note"}),"Keep my note"),await r.click(a.getByRole("button",{name:"Knowledge"})),await r.click(a.getByRole("button",{name:"Items"})),await s(a.getByRole("heading",{name:"Knowledge: Items"})).toBeVisible(),await s(a.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note"),await r.click(a.getByRole("button",{name:"Project settings"})),await s(a.getByRole("status")).toHaveTextContent("Settings action selected")}},j={args:{surface:"canvas",stickyNavigation:!0},parameters:{docs:{description:{story:"The layout and its pinned navigation use the same owned canvas role. Nested Cards retain their own public appearance; the default layout remains transparent. Switch the global light/dark scheme to inspect the actual shared surface."}}},play:u.play},k={decorators:[t=>e.jsx("div",{className:"pf-detail-workspace-story-centered-host",children:e.jsx(t,{})})],parameters:{docs:{description:{story:"The real workspace establishes start alignment even when its host centers text. Nested components retain their own intentional alignment. This matches the shared Project and Concept header composition."}}}},S={args:{collapsibleDescription:!0,description:"A project description remains complete in the document while the collapsed header shows one line. The action stays outside the clipped region, so it remains reachable at narrow widths. Expand to read all the context and collapse again without changing the saved description."},play:async({canvasElement:t})=>{const a=E(t),o=a.getByRole("button",{name:"Show more"});await s(o).toHaveAttribute("aria-expanded","false"),await r.click(o),await s(a.getByRole("button",{name:"Show less"})).toHaveAttribute("aria-expanded","true"),await r.click(a.getByRole("button",{name:"Show less"})),await s(a.getByRole("button",{name:"Show more"})).toHaveAttribute("aria-expanded","false")}},B={args:{stickyNavigation:!0,longSections:!0},decorators:[t=>e.jsx("div",{className:"pf-detail-workspace-story-scroll",children:e.jsx(t,{})})],play:async({canvasElement:t})=>{const a=E(t);await r.type(a.getByRole("textbox",{name:"Working note"}),"Keep my note while scrolling"),a.getByTestId("detail-workspace-example").scrollTop=500,await r.click(a.getByRole("button",{name:"Knowledge"})),await s(a.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note while scrolling"),await s(a.getByRole("heading",{name:"Knowledge: Overview"})).toBeVisible()}};function ae(){const[t,a]=l.useState("Oat flakes");return e.jsx(V,{"aria-label":"Ingredient draft",value:t,onChange:o=>a(o.target.value)})}function te(){const[t,a]=l.useState("formula"),o=t==="report"||t==="label";return e.jsx(X,{appearance:"filled-pill",intent:"secondary",value:t,onValueChange:p=>{typeof p=="string"&&a(p)},children:e.jsxs(P,{surface:"canvas",header:e.jsx(A,{title:"Multi-component recipe"}),navigationSeparator:!1,navigation:e.jsx(Z,{label:"Recipe areas",areas:[{value:"formulation",label:"Formulation"},{value:"analytics",label:"Analytics"}],area:o?"analytics":"formulation",onAreaChange:p=>a(p==="analytics"?"report":"formula"),children:o?e.jsxs(K,{"aria-label":"Analytics",children:[e.jsx(y,{value:"report",children:"Nutritional"}),e.jsx(y,{value:"label",children:"Label"})]},"analytics"):e.jsxs(K,{"aria-label":"Formulation",children:[e.jsx(y,{value:"formula",children:"Formula & Process"}),e.jsx(y,{value:"targets",children:"Recipe targets"})]},"formulation")}),children:[e.jsx(v,{value:"formula",flush:!0,keepMounted:!0,children:e.jsx($,{density:"dense",label:"Formula and processing workspace",resizeLabel:"Resize formula and processing sections",primary:e.jsx(ae,{}),secondary:e.jsx(V,{"aria-label":"Processing draft",defaultValue:"Mix"})})}),e.jsx(v,{value:"targets",flush:!0,children:e.jsxs(Y,{children:[e.jsx(d,{children:e.jsx(m,{children:e.jsx(h,{children:"Ingredients"})})}),e.jsx(d,{children:e.jsx(m,{children:e.jsx(h,{children:"Process"})})})]})}),e.jsx(v,{value:"report",flush:!0,children:e.jsx(q,{actions:e.jsx(c,{emphasis:"secondary",onClick:()=>a("label"),children:"View label"}),children:e.jsx(i,{children:"Nutrient summary"})})}),e.jsx(v,{value:"label",flush:!0,children:"Nutrition Facts"})]})})}const R={render:()=>e.jsx(te,{}),play:async({canvasElement:t})=>{const a=E(t),o=a.getByRole("textbox",{name:"Ingredient draft"});o.focus(),await r.keyboard("{End} 100 g"),await s(o).toHaveValue("Oat flakes 100 g"),await r.click(a.getByRole("tab",{name:"Analytics"})),await r.click(a.getByRole("button",{name:"View label"})),await s(a.getByText("Nutrition Facts")).toBeVisible(),await r.click(a.getByRole("tab",{name:"Formulation"})),await s(o).toBeVisible(),await s(o).toHaveValue("Oat flakes 100 g")}};x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:"{}",...x.parameters?.docs?.source}}};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    showPanel: true
  }
}`,...w.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: "A long project name that remains readable alongside its actions and supporting context",
    description: "A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",
    showPanel: true
  }
}`,...b.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-detail-workspace-story-narrow">
        <Story />
      </div>],
  args: {
    showPanel: true
  }
}`,...f.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...j.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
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
}`,...B.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};const ia=["Playground","WithSupportingPanel","LongContent","Narrow","NavigationKeepsDraft","CanvasSurface","CenteredHost","CollapsibleDescription","StickyNavigation","RecipeComposition"];export{j as CanvasSurface,k as CenteredHost,S as CollapsibleDescription,b as LongContent,f as Narrow,u as NavigationKeepsDraft,x as Playground,R as RecipeComposition,B as StickyNavigation,w as WithSupportingPanel,ia as __namedExportsOrder,ra as default};
