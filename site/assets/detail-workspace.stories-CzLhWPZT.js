import{j as e,r as l}from"./iframe-DqysyKgU.js";import{D as K,a as D,b as A,c as J}from"./detail-workspace-BIQ0riKX.js";import{C as p,a as m,b as h,d as g}from"./card-BvS5Hrsl.js";import{T as s}from"./text-D_4E6Dbo.js";import{I as V}from"./input-gHWOUKkn.js";import{B as c}from"./button-BMuN7qpz.js";import{S as Q}from"./settings-BPiOYhY9.js";import{I as X}from"./image-x3d_BUN7.js";import{T as Z,c as x,e as $,a as O,b as v}from"./tabs-ry3CktrS.js";import{D as ee}from"./detail-workspace-split-BnpBML7U.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./separator-DDVq8JNf.js";import"./Separator-tm-Yl7pL.js";import"./useRenderElement-BwAc4f20.js";import"./useRender-CVeT4MAM.js";/* empty css                    */import"./Input-BiltUohB.js";import"./useIsoLayoutEffect-Ctem3BXr.js";import"./useTimeout-BCua0deO.js";import"./useOnMount-DwVLf5U5.js";import"./useSetFieldFocused-DOpWWU8R.js";import"./useBaseUiId-B-N8Ci_0.js";import"./reason-parts-CL3gZYqn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-C79vUu3q.js";import"./indicator-C-GeCCep.js";import"./Button-CCcbkp62.js";import"./useButton-CVLyGkpJ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./loader-circle-C33TzOET.js";import"./createLucideIcon-BmqEkrRq.js";import"./icon-C-LSRiWg.js";import"./arrow-right-KLdKpu57.js";import"./dot-CuPl9yZ4.js";import"./TabsList-Ci7Y6ioo.js";import"./useControlled-CA6x0lJF.js";import"./CompositeList-DUmspVn0.js";import"./useCompositeListItem-dDACiVra.js";import"./owner-CvMgaIeV.js";import"./CompositeRoot-BqAqWAKn.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DjAW27GI.js";import"./useCompositeItem-Dmfwa5QK.js";import"./inertValue-Boy5lLn7.js";import"./useOpenChangeComplete-CLngVyGY.js";import"./index-B_5hGyID.js";import"./index-2LTfK-9M.js";import"./useAnimationFrame-Cm-t9yFf.js";import"./useTransitionStatus-B-y59qjF.js";import"./resizable-eV3DIpms.js";import"./react-resizable-panels.browser-D4EsZJi7.js";import"./grip-vertical-CPHHqAO1.js";const{expect:r,userEvent:i,within:E}=__STORYBOOK_MODULE_TEST__;function te({title:a,description:t,showSecondaryNavigation:o,showFooter:d,showPanel:F,collapsibleDescription:H,longSections:L,..._}){const[C,z]=l.useState("Workbench"),[N,G]=l.useState("Overview"),[M,W]=l.useState(""),[q,U]=l.useState(""),[P,Y]=l.useState(!1);return e.jsxs(D,{..._,"data-testid":"detail-workspace-example",header:e.jsx(K,{media:e.jsx(c,{iconOnly:!0,emphasis:"ghost","aria-label":"Change project image",onClick:()=>W("Image action selected"),children:e.jsx(X,{})}),title:a,description:t,descriptionExpanded:H?P:void 0,descriptionActions:H?e.jsx(c,{emphasis:"link",size:"small","aria-expanded":P,onClick:()=>Y(n=>!n),children:P?"Show less":"Show more"}):void 0,actions:e.jsxs(e.Fragment,{children:[e.jsx(s,{variant:"body-compact",children:"0 of 4 milestones complete"}),e.jsx(c,{iconOnly:!0,emphasis:"secondary","aria-label":"Project settings",onClick:()=>W("Settings action selected"),children:e.jsx(Q,{})})]})}),navigation:e.jsx("nav",{"aria-label":"Workspace sections",className:"pf-detail-workspace-story-navigation",children:["Workbench","Knowledge"].map(n=>e.jsx(c,{emphasis:C===n?"secondary":"ghost","aria-current":C===n?"page":void 0,onClick:()=>z(n),children:n},n))}),secondaryNavigation:o?e.jsx("nav",{"aria-label":"Section views",className:"pf-detail-workspace-story-navigation",children:["Overview","Items"].map(n=>e.jsx(c,{emphasis:N===n?"secondary":"ghost","aria-current":N===n?"page":void 0,onClick:()=>G(n),children:n},n))}):void 0,footer:d?e.jsxs(p,{children:[e.jsx(m,{children:e.jsx(h,{render:e.jsx("h2",{}),children:"Next step"})}),e.jsxs(g,{children:[e.jsx(s,{children:"Add the first input to begin this project."}),e.jsx(c,{onClick:()=>W("Input action selected"),children:"Open inputs"})]})]}):void 0,panel:F?e.jsxs(p,{children:[e.jsx(m,{children:e.jsx(h,{render:e.jsx("h2",{}),children:"Activity"})}),e.jsx(g,{children:e.jsx(s,{children:"No activity yet."})})]}):void 0,panelLabel:"Supporting activity",children:[e.jsxs(p,{children:[e.jsx(m,{children:e.jsxs(h,{render:e.jsx("h2",{}),children:[C,": ",N]})}),e.jsxs(g,{children:[e.jsx(s,{children:"This fixture demonstrates the shell's real slots. Its actions remain local to the example."}),e.jsx(V,{"aria-label":"Working note",placeholder:"Enter a working note",value:q,onChange:n=>U(n.target.value)}),e.jsx(s,{role:"status",children:M})]})]}),L&&Array.from({length:8},(n,I)=>e.jsxs(p,{children:[e.jsx(m,{children:e.jsxs(h,{render:e.jsx("h2",{}),children:["Workspace section ",I+1]})}),e.jsx(g,{children:e.jsx(s,{children:"Additional local example content makes the workspace scroll so both navigation tiers can remain reachable."})})]},I))]})}const it={title:"Design System Package/Layouts/DetailWorkspace",component:te,subcomponents:{DetailWorkspace:D,DetailWorkspaceHeader:K},parameters:{layout:"fullscreen",controls:{include:["title","description","showSecondaryNavigation","showFooter","showPanel","collapsibleDescription","stickyNavigation","longSections"]},docs:{description:{component:"Entity detail shell with header, two optional navigation tiers, content, footer and supporting panel slots. The actual shared implementation composes Text and Separator; the host supplies data, controls and behavior. See detail-workspace/README.md for ownership, anatomy and accessibility contracts."}}},args:{title:"Diffuse Test Project",description:"Project context and development work in one place.",showSecondaryNavigation:!0,showFooter:!0,showPanel:!1,collapsibleDescription:!1,stickyNavigation:!1,surface:"transparent",longSections:!1},argTypes:{title:{control:"text"},description:{control:"text"},showSecondaryNavigation:{control:"boolean"},showFooter:{control:"boolean"},showPanel:{control:"boolean"},collapsibleDescription:{control:"boolean"},stickyNavigation:{control:"boolean"},surface:{control:"select",options:["transparent","canvas"]},longSections:{control:"boolean"}}},w={},y={args:{showPanel:!0}},b={args:{title:"A long project name that remains readable alongside its actions and supporting context",description:"A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",showPanel:!0}},j={decorators:[a=>e.jsx("div",{className:"pf-detail-workspace-story-narrow",children:e.jsx(a,{})})],args:{showPanel:!0}},u={play:async({canvasElement:a})=>{const t=E(a);await i.type(t.getByRole("textbox",{name:"Working note"}),"Keep my note"),await i.click(t.getByRole("button",{name:"Knowledge"})),await i.click(t.getByRole("button",{name:"Items"})),await r(t.getByRole("heading",{name:"Knowledge: Items"})).toBeVisible(),await r(t.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note"),await i.click(t.getByRole("button",{name:"Project settings"})),await r(t.getByRole("status")).toHaveTextContent("Settings action selected")}},f={args:{surface:"canvas",stickyNavigation:!0},parameters:{docs:{description:{story:"The layout and its pinned navigation use the same owned canvas role. Nested Cards retain their own public appearance; the default layout remains transparent. Switch the global light/dark scheme to inspect the actual shared surface."}}},play:u.play},k={decorators:[a=>e.jsx("div",{className:"pf-detail-workspace-story-centered-host",children:e.jsx(a,{})})],parameters:{docs:{description:{story:"The real workspace establishes start alignment even when its host centers text. Nested components retain their own intentional alignment. This matches the shared Project and Concept header composition."}}}},S={args:{collapsibleDescription:!0,description:"A project description remains complete in the document while the collapsed header shows one line. The action stays outside the clipped region, so it remains reachable at narrow widths. Expand to read all the context and collapse again without changing the saved description."},play:async({canvasElement:a})=>{const t=E(a),o=t.getByRole("button",{name:"Show more"});await r(o).toHaveAttribute("aria-expanded","false"),await i.click(o),await r(t.getByRole("button",{name:"Show less"})).toHaveAttribute("aria-expanded","true"),await i.click(t.getByRole("button",{name:"Show less"})),await r(t.getByRole("button",{name:"Show more"})).toHaveAttribute("aria-expanded","false")}},B={args:{stickyNavigation:!0,longSections:!0},decorators:[a=>e.jsx("div",{className:"pf-detail-workspace-story-scroll",children:e.jsx(a,{})})],play:async({canvasElement:a})=>{const t=E(a);await i.type(t.getByRole("textbox",{name:"Working note"}),"Keep my note while scrolling"),t.getByTestId("detail-workspace-example").scrollTop=500,await i.click(t.getByRole("button",{name:"Knowledge"})),await r(t.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note while scrolling"),await r(t.getByRole("heading",{name:"Knowledge: Overview"})).toBeVisible()}};function ae(){const[a,t]=l.useState("Oat flakes");return e.jsx(V,{"aria-label":"Ingredient draft",value:a,onChange:o=>t(o.target.value)})}function ne(){const[a,t]=l.useState("formula"),o=a==="report"||a==="label";return e.jsx(Z,{appearance:"filled-pill",intent:"secondary",value:a,onValueChange:d=>{typeof d=="string"&&t(d)},children:e.jsxs(D,{surface:"canvas",header:e.jsx(K,{title:"Multi-component recipe"}),navigationSeparator:!1,navigation:e.jsx($,{label:"Recipe areas",areas:[{value:"formulation",label:"Formulation"},{value:"analytics",label:"Analytics"}],area:o?"analytics":"formulation",onAreaChange:d=>t(d==="analytics"?"report":"formula"),children:o?e.jsxs(O,{"aria-label":"Analytics",children:[e.jsx(v,{value:"report",children:"Nutritional"}),e.jsx(v,{value:"label",children:"Label"})]},"analytics"):e.jsxs(O,{"aria-label":"Formulation",children:[e.jsx(v,{value:"formula",children:"Formula & Process"}),e.jsx(v,{value:"targets",children:"Recipe targets"})]},"formulation")}),children:[e.jsx(x,{value:"formula",flush:!0,keepMounted:!0,children:e.jsx(ee,{density:"dense",label:"Formula and processing workspace",resizeLabel:"Resize formula and processing sections",primary:e.jsx(ae,{}),secondary:e.jsx(V,{"aria-label":"Processing draft",defaultValue:"Mix"})})}),e.jsx(x,{value:"targets",flush:!0,children:e.jsxs(A,{children:[e.jsx(p,{children:e.jsx(m,{children:e.jsx(h,{children:"Ingredients"})})}),e.jsx(p,{children:e.jsx(m,{children:e.jsx(h,{children:"Process"})})})]})}),e.jsx(x,{value:"report",flush:!0,children:e.jsx(J,{actions:e.jsx(c,{emphasis:"secondary",onClick:()=>t("label"),children:"View label"}),children:e.jsx(s,{children:"Nutrient summary"})})}),e.jsx(x,{value:"label",flush:!0,children:"Nutrition Facts"})]})})}const R={render:()=>e.jsx(ne,{}),play:async({canvasElement:a})=>{const t=E(a),o=t.getByRole("textbox",{name:"Ingredient draft"});o.focus(),await i.keyboard("{End} 100 g"),await r(o).toHaveValue("Oat flakes 100 g"),await i.click(t.getByRole("tab",{name:"Analytics"})),await i.click(t.getByRole("button",{name:"View label"})),await r(t.getByText("Nutrition Facts")).toBeVisible(),await i.click(t.getByRole("tab",{name:"Formulation"})),await r(o).toBeVisible(),await r(o).toHaveValue("Oat flakes 100 g")}},T={parameters:{docs:{description:{story:"Two or three related sections use muted cards. Dividers run horizontally when the available width requires a single column."}}},render:()=>e.jsxs(D,{header:"Knowledge",surface:"canvas",children:[e.jsxs(A,{grouped:!0,children:[e.jsxs("section",{children:[e.jsx(s,{render:e.jsx("h2",{}),variant:"section-heading",children:"Instructions"}),e.jsx(s,{variant:"body-compact",tone:"muted",children:"Standing guidance for every agent working in this project."})]}),e.jsxs("section",{children:[e.jsx(s,{render:e.jsx("h2",{}),variant:"section-heading",children:"Reference documents"}),e.jsx(s,{variant:"body-compact",tone:"muted",children:"Choose which files agents can read on the Documents tab."})]})]}),e.jsx(A,{columns:3,grouped:!0,children:["Open","Developed","Parked"].map(a=>e.jsxs("section",{children:[e.jsx(s,{render:e.jsx("h3",{}),variant:"subtitle",children:a}),e.jsxs(s,{variant:"caption",tone:"muted",children:["No ",a.toLowerCase()," inputs."]})]},a))})]})};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:"{}",...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    showPanel: true
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    title: "A long project name that remains readable alongside its actions and supporting context",
    description: "A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",
    showPanel: true
  }
}`,...b.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  decorators: [Story => <div className="pf-detail-workspace-story-narrow">
        <Story />
      </div>],
  args: {
    showPanel: true
  }
}`,...j.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}};f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Two or three related sections use muted cards. Dividers run horizontally when the available width requires a single column."
      }
    }
  },
  render: () => <DetailWorkspace header="Knowledge" surface="canvas">
      <DetailWorkspaceGrid grouped>
        <section>
          <Text render={<h2 />} variant="section-heading">
            Instructions
          </Text>
          <Text variant="body-compact" tone="muted">
            Standing guidance for every agent working in this project.
          </Text>
        </section>
        <section>
          <Text render={<h2 />} variant="section-heading">
            Reference documents
          </Text>
          <Text variant="body-compact" tone="muted">
            Choose which files agents can read on the Documents tab.
          </Text>
        </section>
      </DetailWorkspaceGrid>
      <DetailWorkspaceGrid columns={3} grouped>
        {["Open", "Developed", "Parked"].map(status => <section key={status}>
            <Text render={<h3 />} variant="subtitle">
              {status}
            </Text>
            <Text variant="caption" tone="muted">
              No {status.toLowerCase()} inputs.
            </Text>
          </section>)}
      </DetailWorkspaceGrid>
    </DetailWorkspace>
}`,...T.parameters?.docs?.source}}};const ct=["Playground","WithSupportingPanel","LongContent","Narrow","NavigationKeepsDraft","CanvasSurface","CenteredHost","CollapsibleDescription","StickyNavigation","RecipeComposition","GroupedSections"];export{f as CanvasSurface,k as CenteredHost,S as CollapsibleDescription,T as GroupedSections,b as LongContent,j as Narrow,u as NavigationKeepsDraft,w as Playground,R as RecipeComposition,B as StickyNavigation,y as WithSupportingPanel,ct as __namedExportsOrder,it as default};
