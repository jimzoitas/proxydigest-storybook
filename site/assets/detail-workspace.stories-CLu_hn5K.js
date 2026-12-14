import{j as e,r as l}from"./iframe-cUeDJAr2.js";import{D as P,a as C,b as I,c as J}from"./detail-workspace-CfxCyewm.js";import{C as d,a as p,b as u,d as g}from"./card-k_IY7qi-.js";import{T as o}from"./text-CLv4toQe.js";import{I as H}from"./input-D0i88VCK.js";import{B as c}from"./button-Ckw7R9s3.js";import{S as Q}from"./settings-CKd8AelU.js";import{I as X}from"./image-DTxAw6lZ.js";import{T as Z,c as x,e as $,a as O,b as v}from"./tabs-Do6JUOy3.js";import{D as ee}from"./detail-workspace-split-CkReQSX7.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./separator-B8JJuHkB.js";import"./Separator-BIzMgkqu.js";import"./useRenderElement-DNbPAAoI.js";import"./useRender-CxL-d4V7.js";/* empty css                    */import"./Input-DcqZdluT.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./useTimeout-DexAlhkd.js";import"./useOnMount-D4k0xYOx.js";import"./useSetFieldFocused-CLkjF-0i.js";import"./useBaseUiId-DQRWrl4_.js";import"./reason-parts-B_gu3GQp.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueChanged-CH_4Av-C.js";import"./indicator-funaJFcq.js";import"./Button-Dfw5bQCY.js";import"./useButton-30pBve5G.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./loader-circle-BmsJM-Vn.js";import"./createLucideIcon-DCsXxUry.js";import"./icon-B5sfPgwL.js";import"./arrow-right-BRvexJ3Y.js";import"./dot-BjRRbhsJ.js";import"./TabsList-2sirniU2.js";import"./useControlled-CPYSsKAf.js";import"./CompositeList-Dn-B9cCX.js";import"./useCompositeListItem-CHIcGvW5.js";import"./owner-CvMgaIeV.js";import"./CompositeRoot-WAUyISBo.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DHzQF5c-.js";import"./useCompositeItem-8UEU4J0L.js";import"./inertValue-Bx39I5HF.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useTransitionStatus-BjoSMSyW.js";import"./resizable-DtnhJF09.js";import"./react-resizable-panels.browser-SuPjF6xu.js";import"./grip-vertical-CG0_aDir.js";const{expect:r,userEvent:i,within:E}=__STORYBOOK_MODULE_TEST__;function te({title:a,description:t,showSecondaryNavigation:n,showFooter:m,showPanel:F,collapsibleDescription:K,longSections:L,..._}){const[N,G]=l.useState("Workbench"),[D,z]=l.useState("Overview"),[M,A]=l.useState(""),[U,Y]=l.useState(""),[W,q]=l.useState(!1);return e.jsxs(C,{..._,"data-testid":"detail-workspace-example",header:e.jsx(P,{media:e.jsx(c,{iconOnly:!0,emphasis:"ghost","aria-label":"Change project image",onClick:()=>A("Image action selected"),children:e.jsx(X,{})}),title:a,description:t,descriptionExpanded:K?W:void 0,descriptionActions:K?e.jsx(c,{emphasis:"link",size:"small","aria-expanded":W,onClick:()=>q(s=>!s),children:W?"Show less":"Show more"}):void 0,actions:e.jsxs(e.Fragment,{children:[e.jsx(o,{variant:"body-compact",children:"0 of 4 milestones complete"}),e.jsx(c,{iconOnly:!0,emphasis:"secondary","aria-label":"Project settings",onClick:()=>A("Settings action selected"),children:e.jsx(Q,{})})]})}),navigation:e.jsx("nav",{"aria-label":"Workspace sections",className:"pf-detail-workspace-story-navigation",children:["Workbench","Knowledge"].map(s=>e.jsx(c,{emphasis:N===s?"secondary":"ghost","aria-current":N===s?"page":void 0,onClick:()=>G(s),children:s},s))}),secondaryNavigation:n?e.jsx("nav",{"aria-label":"Section views",className:"pf-detail-workspace-story-navigation",children:["Overview","Items"].map(s=>e.jsx(c,{emphasis:D===s?"secondary":"ghost","aria-current":D===s?"page":void 0,onClick:()=>z(s),children:s},s))}):void 0,footer:m?e.jsxs(d,{children:[e.jsx(p,{children:e.jsx(u,{render:e.jsx("h2",{}),children:"Next step"})}),e.jsxs(g,{children:[e.jsx(o,{children:"Add the first input to begin this project."}),e.jsx(c,{onClick:()=>A("Input action selected"),children:"Open inputs"})]})]}):void 0,panel:F?e.jsxs(d,{children:[e.jsx(p,{children:e.jsx(u,{render:e.jsx("h2",{}),children:"Activity"})}),e.jsx(g,{children:e.jsx(o,{children:"No activity yet."})})]}):void 0,panelLabel:"Supporting activity",children:[e.jsxs(d,{children:[e.jsx(p,{children:e.jsxs(u,{render:e.jsx("h2",{}),children:[N,": ",D]})}),e.jsxs(g,{children:[e.jsx(o,{children:"This fixture demonstrates the shell's real slots. Its actions remain local to the example."}),e.jsx(H,{"aria-label":"Working note",placeholder:"Enter a working note",value:U,onChange:s=>Y(s.target.value)}),e.jsx(o,{role:"status",children:M})]})]}),L&&Array.from({length:8},(s,V)=>e.jsxs(d,{children:[e.jsx(p,{children:e.jsxs(u,{render:e.jsx("h2",{}),children:["Workspace section ",V+1]})}),e.jsx(g,{children:e.jsx(o,{children:"Additional local example content makes the workspace scroll so both navigation tiers can remain reachable."})})]},V))]})}const it={title:"Design System Package/Layouts/DetailWorkspace",component:te,subcomponents:{DetailWorkspace:C,DetailWorkspaceHeader:P},parameters:{layout:"fullscreen",controls:{include:["title","description","showSecondaryNavigation","showFooter","showPanel","collapsibleDescription","stickyNavigation","longSections"]},docs:{description:{component:"Entity detail shell with header, two optional navigation tiers, content, footer and supporting panel slots. The actual shared implementation composes Text and Separator; the host supplies data, controls and behavior. See detail-workspace/README.md for ownership, anatomy and accessibility contracts."}}},args:{title:"Diffuse Test Project",description:"Project context and development work in one place.",showSecondaryNavigation:!0,showFooter:!0,showPanel:!1,collapsibleDescription:!1,stickyNavigation:!1,surface:"transparent",longSections:!1},argTypes:{title:{control:"text"},description:{control:"text"},showSecondaryNavigation:{control:"boolean"},showFooter:{control:"boolean"},showPanel:{control:"boolean"},collapsibleDescription:{control:"boolean"},stickyNavigation:{control:"boolean"},surface:{control:"select",options:["transparent","canvas"]},longSections:{control:"boolean"}}},w={},y={args:{showPanel:!0}},b={args:{title:"A long project name that remains readable alongside its actions and supporting context",description:"A detailed description that wraps naturally within the page rather than forcing the application viewport to scroll horizontally.",showPanel:!0}},f={decorators:[a=>e.jsx("div",{className:"pf-detail-workspace-story-narrow",children:e.jsx(a,{})})],args:{showPanel:!0}},h={play:async({canvasElement:a})=>{const t=E(a);await i.type(t.getByRole("textbox",{name:"Working note"}),"Keep my note"),await i.click(t.getByRole("button",{name:"Knowledge"})),await i.click(t.getByRole("button",{name:"Items"})),await r(t.getByRole("heading",{name:"Knowledge: Items"})).toBeVisible(),await r(t.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note"),await i.click(t.getByRole("button",{name:"Project settings"})),await r(t.getByRole("status")).toHaveTextContent("Settings action selected")}},j={args:{surface:"canvas",stickyNavigation:!0},parameters:{docs:{description:{story:"The layout and its pinned navigation use the same owned canvas role. Nested Cards retain their own public appearance; the default layout remains transparent. Switch the global light/dark scheme to inspect the actual shared surface."}}},play:h.play},k={decorators:[a=>e.jsx("div",{className:"pf-detail-workspace-story-centered-host",children:e.jsx(a,{})})],parameters:{docs:{description:{story:"The real workspace establishes start alignment even when its host centers text. Nested components retain their own intentional alignment. This matches the shared Project and Concept header composition."}}}},S={args:{collapsibleDescription:!0,description:"A project description remains complete in the document while the collapsed header shows one line. The action stays outside the clipped region, so it remains reachable at narrow widths. Expand to read all the context and collapse again without changing the saved description."},play:async({canvasElement:a})=>{const t=E(a),n=t.getByRole("button",{name:"Show more"});await r(n).toHaveAttribute("aria-expanded","false"),await i.click(n),await r(t.getByRole("button",{name:"Show less"})).toHaveAttribute("aria-expanded","true"),await i.click(t.getByRole("button",{name:"Show less"})),await r(t.getByRole("button",{name:"Show more"})).toHaveAttribute("aria-expanded","false")}},B={args:{stickyNavigation:!0,longSections:!0},decorators:[a=>e.jsx("div",{className:"pf-detail-workspace-story-scroll",children:e.jsx(a,{})})],play:async({canvasElement:a})=>{const t=E(a);await i.type(t.getByRole("textbox",{name:"Working note"}),"Keep my note while scrolling"),t.getByTestId("detail-workspace-example").scrollTop=500,await i.click(t.getByRole("button",{name:"Knowledge"})),await r(t.getByRole("textbox",{name:"Working note"})).toHaveValue("Keep my note while scrolling"),await r(t.getByRole("heading",{name:"Knowledge: Overview"})).toBeVisible()}};function ae(){const[a,t]=l.useState("Oat flakes");return e.jsx(H,{"aria-label":"Ingredient draft",value:a,onChange:n=>t(n.target.value)})}function ne(){const[a,t]=l.useState("formula"),n=a==="report"||a==="label";return e.jsx(Z,{appearance:"filled-pill",intent:"secondary",value:a,onValueChange:m=>{typeof m=="string"&&t(m)},children:e.jsxs(C,{surface:"canvas",header:e.jsx(P,{title:"Multi-component recipe"}),navigationSeparator:!1,navigation:e.jsx($,{label:"Recipe areas",areas:[{value:"formulation",label:"Formulation"},{value:"analytics",label:"Analytics"}],area:n?"analytics":"formulation",onAreaChange:m=>t(m==="analytics"?"report":"formula"),children:n?e.jsxs(O,{"aria-label":"Analytics",children:[e.jsx(v,{value:"report",children:"Nutritional"}),e.jsx(v,{value:"label",children:"Label"})]},"analytics"):e.jsxs(O,{"aria-label":"Formulation",children:[e.jsx(v,{value:"formula",children:"Formula & Process"}),e.jsx(v,{value:"targets",children:"Recipe targets"})]},"formulation")}),children:[e.jsx(x,{value:"formula",flush:!0,keepMounted:!0,children:e.jsx(ee,{density:"dense",label:"Formula and processing workspace",resizeLabel:"Resize formula and processing sections",primary:e.jsx(ae,{}),secondary:e.jsx(H,{"aria-label":"Processing draft",defaultValue:"Mix"})})}),e.jsx(x,{value:"targets",flush:!0,children:e.jsxs(I,{children:[e.jsx(d,{children:e.jsx(p,{children:e.jsx(u,{children:"Ingredients"})})}),e.jsx(d,{children:e.jsx(p,{children:e.jsx(u,{children:"Process"})})})]})}),e.jsx(x,{value:"report",flush:!0,children:e.jsx(J,{actions:e.jsx(c,{emphasis:"secondary",onClick:()=>t("label"),children:"View label"}),children:e.jsx(o,{children:"Nutrient summary"})})}),e.jsx(x,{value:"label",flush:!0,children:"Nutrition Facts"})]})})}const R={render:()=>e.jsx(ne,{}),play:async({canvasElement:a})=>{const t=E(a),n=t.getByRole("textbox",{name:"Ingredient draft"});n.focus(),await i.keyboard("{End} 100 g"),await r(n).toHaveValue("Oat flakes 100 g"),await i.click(t.getByRole("tab",{name:"Analytics"})),await i.click(t.getByRole("button",{name:"View label"})),await r(t.getByText("Nutrition Facts")).toBeVisible(),await i.click(t.getByRole("tab",{name:"Formulation"})),await r(n).toBeVisible(),await r(n).toHaveValue("Oat flakes 100 g")}},T={parameters:{docs:{description:{story:"Amber groups Instructions and blue groups Reference documents. The divider remains visible when the cards stack. Input groups use flat cards with muted, bordered items inside. Both grids stack on narrow screens."}}},render:()=>e.jsxs(C,{header:"Knowledge",surface:"canvas",children:[e.jsxs(I,{grouped:!0,groupSurfaces:["amber","blue"],children:[e.jsxs("section",{children:[e.jsx(o,{render:e.jsx("h2",{}),variant:"section-heading",children:"Instructions"}),e.jsx(o,{variant:"body-compact",tone:"muted",children:"Standing guidance for every agent working in this project."})]}),e.jsxs("section",{children:[e.jsx(o,{render:e.jsx("h2",{}),variant:"section-heading",children:"Reference documents"}),e.jsx(o,{variant:"body-compact",tone:"muted",children:"Choose which files agents can read on the Documents tab."})]})]}),e.jsx(I,{columns:3,grouped:"flat",children:[{status:"Open",title:"One cup and lid for the range",kind:"Idea"},{status:"Developed",title:"An oat base for breakfast",kind:"Brief"},{status:"Parked"}].map(({status:a,title:t,kind:n})=>e.jsxs("section",{children:[e.jsx(o,{render:e.jsx("h3",{}),variant:"subtitle",children:a}),t?e.jsx(d,{surface:"muted",render:e.jsx("article",{}),children:e.jsxs(p,{children:[e.jsx(o,{render:e.jsx("h4",{}),variant:"body-compact",weight:"semibold",children:t}),e.jsx(o,{variant:"caption",tone:"muted",children:n})]})}):e.jsxs(o,{variant:"caption",tone:"muted",children:["No ",a.toLowerCase()," inputs."]})]},a))})]})};w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:"{}",...w.parameters?.docs?.source}}};y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    showPanel: true
  }
}`,...y.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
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
}`,...f.parameters?.docs?.source}}};h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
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
}`,...h.parameters?.docs?.source}}};j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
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
}`,...R.parameters?.docs?.source}}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: "Amber groups Instructions and blue groups Reference documents. The divider remains visible when the cards stack. Input groups use flat cards with muted, bordered items inside. Both grids stack on narrow screens."
      }
    }
  },
  render: () => <DetailWorkspace header="Knowledge" surface="canvas">
      <DetailWorkspaceGrid grouped groupSurfaces={["amber", "blue"]}>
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
      <DetailWorkspaceGrid columns={3} grouped="flat">
        {[{
        status: "Open",
        title: "One cup and lid for the range",
        kind: "Idea"
      }, {
        status: "Developed",
        title: "An oat base for breakfast",
        kind: "Brief"
      }, {
        status: "Parked"
      }].map(({
        status,
        title,
        kind
      }) => <section key={status}>
            <Text render={<h3 />} variant="subtitle">
              {status}
            </Text>
            {title ? <Card surface="muted" render={<article />}>
                <CardHeader>
                  <Text render={<h4 />} variant="body-compact" weight="semibold">
                    {title}
                  </Text>
                  <Text variant="caption" tone="muted">
                    {kind}
                  </Text>
                </CardHeader>
              </Card> : <Text variant="caption" tone="muted">
                No {status.toLowerCase()} inputs.
              </Text>}
          </section>)}
      </DetailWorkspaceGrid>
    </DetailWorkspace>
}`,...T.parameters?.docs?.source}}};const ct=["Playground","WithSupportingPanel","LongContent","Narrow","NavigationKeepsDraft","CanvasSurface","CenteredHost","CollapsibleDescription","StickyNavigation","RecipeComposition","GroupedSections"];export{j as CanvasSurface,k as CenteredHost,S as CollapsibleDescription,T as GroupedSections,b as LongContent,f as Narrow,h as NavigationKeepsDraft,w as Playground,R as RecipeComposition,B as StickyNavigation,y as WithSupportingPanel,ct as __namedExportsOrder,it as default};
