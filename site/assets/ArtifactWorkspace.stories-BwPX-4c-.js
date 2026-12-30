import{j as e,r as y}from"./iframe-B69oMrzx.js";import{p as ne}from"./proxyLogo-DyzXEHuK.js";import{c as h}from"./cn-M6QGW1UD.js";import{I as V}from"./icon-D8JYyfYd.js";import{T as p}from"./text-BUUXDOMN.js";import{C as W}from"./card-DEpHZnFf.js";import{B as m}from"./button-D27z88W2.js";import{C as U}from"./check-CceFVmvx.js";import{B as E}from"./badge-DFw-jXil.js";import{F as G}from"./flask-conical-CWMWZpkI.js";import{P as $}from"./plus-8SukTSQi.js";import{L as P}from"./lightbulb-Bexmh7DA.js";import{S as K}from"./sparkles-B3LrtVj7.js";import{S as Y}from"./star-DnT6R82z.js";import{P as ie}from"./package-DL-6NZmH.js";import{C as re}from"./chef-hat-BV3ue2xk.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./tooltip-wvwIQ0jY.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Bx6lSdQg.js";import"./ReactStore-A4ypEhQa.js";import"./index-CV5fMyIf.js";import"./index-D94Nps8l.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B_hpkUhN.js";import"./useIsoLayoutEffect-BGD7jfQk.js";import"./useRenderElement-uvKygCrS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-w8fUjcte.js";import"./with-selector-BPxRF2t4.js";import"./FloatingRootStore-DXyprZmF.js";import"./useOpenChangeComplete-DbTTZdbb.js";import"./useAnimationFrame-Co37yyfz.js";import"./useOnMount-BWVFDxbU.js";import"./useTimeout-B20nLTnV.js";import"./useTransitionStatus-D1q0CDS-.js";import"./store-DrVHfd9m.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-riDCYBAW.js";import"./useBaseUiId-Bo7VP1IA.js";import"./safePolygon-Btba_pLt.js";import"./useFocus-B_bJ5HqB.js";import"./usePopupHandleStore-ByYxxVIc.js";import"./FloatingPortalLite-DOF1UVy0.js";import"./usePositioner-C0vLmpO8.js";import"./DirectionContext-BjzoifhI.js";import"./useRender-Qc0Dfvpw.js";import"./loader-circle-BQjRs12D.js";import"./createLucideIcon-Bff3bk32.js";import"./sparkle-D-JcfUYa.js";import"./indicator-0tYkSDJy.js";import"./Button-BZqgqhiP.js";import"./useButton-08JcNsG2.js";import"./x-Dxv7nZqv.js";function k({title:n,description:a,icon:t,actions:i,surface:r="canvas",children:s,className:o,...c}){return e.jsxs("section",{className:h("pf-artifact-workspace-section",o),"data-surface":r,...c,children:[(n||i)&&e.jsxs("div",{className:"pf-artifact-workspace-section__heading",children:[n&&e.jsxs("div",{className:"pf-artifact-workspace-inline",children:[t&&e.jsx(V,{size:"small","data-pf-component":"Icon",children:t}),e.jsx(p,{render:e.jsx("h2",{}),variant:"subtitle","data-pf-component":"Text",children:n})]}),i&&e.jsx("div",{className:"pf-artifact-workspace-actions",children:i})]}),a&&e.jsx(p,{variant:"body",tone:"muted","data-pf-component":"Text",children:a}),s]})}function J({alt:n,caption:a,className:t,loading:i="lazy",...r}){return e.jsxs("figure",{className:"pf-artifact-workspace-image",children:[e.jsx("img",{...r,alt:n,loading:i,className:h("pf-artifact-workspace-image__content",t)}),a?e.jsx(p,{render:e.jsx("figcaption",{}),variant:"caption",tone:"muted",children:a}):null]})}function q({children:n,edges:a,cardAppearance:t,className:i,"aria-label":r,"aria-labelledby":s,...o}){return e.jsx(W,{appearance:t,"data-pf-component":"Card",children:e.jsx("div",{className:"pf-artifact-lineage-viewport",role:r||s?"region":void 0,"aria-label":r,"aria-labelledby":s,tabIndex:0,children:e.jsxs("div",{className:h("pf-artifact-lineage-board",i),...o,children:[a&&e.jsx("div",{className:"pf-artifact-lineage-board__edges","aria-hidden":"true",children:a}),e.jsx("div",{className:"pf-artifact-lineage-board__columns",children:n})]})})})}function g({title:n,icon:a,count:t,action:i,tone:r,children:s,className:o,...c}){return e.jsxs("section",{className:h("pf-artifact-lineage-column",o),"data-tone":r,...c,children:[e.jsxs("div",{className:"pf-artifact-lineage-column__heading",children:[e.jsxs("div",{className:"pf-artifact-workspace-inline",children:[a&&e.jsx("span",{className:"pf-artifact-lineage-column__icon",children:e.jsx(V,{size:"small","data-pf-component":"Icon",children:a})}),e.jsx(p,{render:e.jsx("h3",{}),variant:"subtitle","data-pf-component":"Text",children:n}),t!==void 0&&e.jsx("span",{className:"pf-artifact-lineage-column__count",children:t})]}),i]}),e.jsx("div",{className:"pf-artifact-lineage-column__items",children:s})]})}function v({title:n,description:a,compact:t=!1,actions:i,actionsVisibility:r="always",marks:s,marksPosition:o="before-actions",onOpen:c,highlighted:d,muted:f,linked:w,cardAppearance:I,children:O,className:Z,onClick:ee,...ae}){const H=y.useId(),L=y.useId(),z=s&&e.jsx("div",{className:"pf-artifact-workspace-inline",children:s}),M=t&&e.jsxs("span",{className:"pf-artifact-lineage-item__copy",children:[e.jsx(p,{render:e.jsx("span",{}),id:H,variant:"body-compact",weight:"medium","data-pf-component":"Text",children:n}),a&&e.jsx(p,{render:e.jsx("span",{}),id:L,variant:"caption",tone:"muted","data-pf-component":"Text",children:a})]}),te=F=>{if(ee?.(F),F.defaultPrevented||!c)return;const D=F.target;D instanceof Element&&D.closest("button,a,input,select,textarea,[role='button'],[role='menuitem']")||c()};return e.jsx(W,{appearance:I,"data-pf-component":"Card",children:e.jsxs("div",{className:h("pf-artifact-lineage-item",Z),"data-highlighted":d||void 0,"data-muted":f||void 0,"data-linked":w||void 0,"data-compact":t||void 0,"data-actions-visibility":c?r:"always",onClick:te,...ae,children:[e.jsxs("div",{className:"pf-artifact-lineage-item__heading","data-marks-position":o,children:[c?e.jsx(m,{emphasis:"link",linkUnderline:"interaction",size:t?"medium":"small","aria-labelledby":t?H:void 0,"aria-describedby":t&&a?L:void 0,wrapLabel:!0,onClick:c,"data-pf-component":"Button",children:M||n}):M||e.jsx(p,{variant:"body",weight:"medium",tone:f?"muted":"default","data-pf-component":"Text",children:n}),o==="before-actions"&&z,i&&e.jsx("div",{className:"pf-artifact-workspace-actions",children:i}),o==="after-actions"&&z]}),!t&&a&&e.jsx(p,{variant:"body",tone:"muted","data-pf-component":"Text",children:a}),O]})})}function b({children:n,className:a,...t}){return e.jsx("div",{className:h("pf-artifact-lineage-empty",a),...t,children:e.jsx(p,{variant:"body",tone:"muted","data-pf-component":"Text",children:n})})}function Q({steps:n,onStepClick:a,className:t,...i}){return e.jsx("ol",{className:h("pf-artifact-workflow-steps",t),...i,children:n.map((r,s)=>e.jsx("li",{children:e.jsxs(m,{size:"small",wrapLabel:!0,emphasis:r.current?"secondary":"ghost","aria-current":r.current?"step":void 0,title:r.hint,onClick:()=>a?.(r.id),"data-pf-component":"Button",children:[r.status==="completed"?e.jsx(V,{size:"small",children:e.jsx(U,{})}):e.jsx(E,{children:s+1}),r.label]})},r.id))})}function X({eyebrow:n,title:a,description:t,meta:i,actions:r,progress:s,steps:o,detailsToggle:c,details:d,cardAppearance:f,className:w,children:I,...O}){return e.jsx(W,{appearance:f,"data-pf-component":"Card",children:e.jsxs("section",{className:h("pf-artifact-workflow",w),"data-card-appearance":f,...O,children:[e.jsxs("div",{className:"pf-artifact-workflow__body",children:[e.jsxs("div",{className:"pf-artifact-workflow__copy",children:[e.jsxs("div",{className:"pf-artifact-workspace-inline",children:[n&&e.jsx(p,{variant:"caption",weight:"semibold",tone:"muted","data-pf-component":"Text",children:n}),e.jsx(p,{render:e.jsx("h2",{}),variant:"subtitle","data-pf-component":"Text",children:a}),i]}),t&&e.jsx(p,{variant:"body",tone:"muted","data-pf-component":"Text",children:t}),I]}),r&&e.jsx("div",{className:"pf-artifact-workspace-actions",children:r})]}),(s||o||c)&&e.jsxs("div",{className:"pf-artifact-workflow__footer",children:[s&&e.jsx("div",{children:s}),o&&e.jsx("div",{className:"pf-artifact-workflow__steps",children:o}),c]}),d&&e.jsx("div",{className:"pf-artifact-workflow__details",children:d})]})})}k.__docgenInfo={description:"A named artifact region. The host supplies data, filtering and actions.",methods:[],displayName:"ArtifactWorkspaceSection",props:{title:{required:!1,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:""},surface:{required:!1,tsType:{name:"union",raw:'"canvas" | "transparent"',elements:[{name:"literal",value:'"canvas"'},{name:"literal",value:'"transparent"'}]},description:"Transparent regions reveal their host canvas; canvas retains the default surface.",defaultValue:{value:'"canvas"',computed:!1}}}};J.__docgenInfo={description:"An artifact image at its intrinsic proportions, constrained to its available region.",methods:[],displayName:"ArtifactWorkspaceImage",props:{alt:{required:!0,tsType:{name:"string"},description:"Meaningful description of this authored artifact. The host owns the source and lifecycle."},caption:{required:!1,tsType:{name:"ReactNode"},description:""},loading:{defaultValue:{value:'"lazy"',computed:!1},required:!1}}};q.__docgenInfo={description:"The scroll viewport stays outside the host-measured connector plane.",methods:[],displayName:"ArtifactLineageBoard",props:{edges:{required:!1,tsType:{name:"ReactNode"},description:""},cardAppearance:{required:!1,tsType:{name:'intersection["appearance"]',raw:'CardProps["appearance"]'},description:"Public Card presentation; the existing raised appearance remains the default."}}};g.__docgenInfo={description:"",methods:[],displayName:"ArtifactLineageColumn",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},count:{required:!1,tsType:{name:"ReactNode"},description:""},action:{required:!1,tsType:{name:"ReactNode"},description:""},tone:{required:!1,tsType:{name:"union",raw:'"input" | "concept" | "recipe" | "finished-good"',elements:[{name:"literal",value:'"input"'},{name:"literal",value:'"concept"'},{name:"literal",value:'"recipe"'},{name:"literal",value:'"finished-good"'}]},description:""}}};v.__docgenInfo={description:`The title is the keyboard-accessible action; sibling actions remain separate
buttons. Clicking non-interactive card space invokes the same host callback.`,methods:[],displayName:"ArtifactLineageItem",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},compact:{required:!1,tsType:{name:"boolean"},description:"Place a short, non-interactive metadata line directly under the title.",defaultValue:{value:"false",computed:!1}},actions:{required:!1,tsType:{name:"ReactNode"},description:""},actionsVisibility:{required:!1,tsType:{name:"union",raw:'"always" | "hover"',elements:[{name:"literal",value:'"always"'},{name:"literal",value:'"hover"'}]},description:"Reveal secondary actions on hover/focus; touch and static titles keep them visible.",defaultValue:{value:'"always"',computed:!1}},marks:{required:!1,tsType:{name:"ReactNode"},description:""},marksPosition:{required:!1,tsType:{name:"union",raw:'"before-actions" | "after-actions"',elements:[{name:"literal",value:'"before-actions"'},{name:"literal",value:'"after-actions"'}]},description:"Place persistent controls at the inline end, after the actions in tab order.",defaultValue:{value:'"before-actions"',computed:!1}},onOpen:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},highlighted:{required:!1,tsType:{name:"boolean"},description:""},muted:{required:!1,tsType:{name:"boolean"},description:""},linked:{required:!1,tsType:{name:"boolean"},description:""},cardAppearance:{required:!1,tsType:{name:'intersection["appearance"]',raw:'CardProps["appearance"]'},description:"Select the nested Card presentation without overriding its internals."}}};b.__docgenInfo={description:"",methods:[],displayName:"ArtifactLineageEmpty"};Q.__docgenInfo={description:"",methods:[],displayName:"ArtifactWorkflowSteps",props:{steps:{required:!0,tsType:{name:"unknown"},description:""},onStepClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""}}};X.__docgenInfo={description:"Next action and outcome summary; status calculation stays in application code.",methods:[],displayName:"ArtifactWorkflowSummary",props:{eyebrow:{required:!1,tsType:{name:"ReactNode"},description:""},title:{required:!0,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},meta:{required:!1,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:""},progress:{required:!1,tsType:{name:"ReactNode"},description:""},steps:{required:!1,tsType:{name:"ReactNode"},description:""},detailsToggle:{required:!1,tsType:{name:"ReactNode"},description:""},details:{required:!1,tsType:{name:"ReactNode"},description:""},cardAppearance:{required:!1,tsType:{name:'intersection["appearance"]',raw:'CardProps["appearance"]'},description:"Public Card presentation; does not change workflow state or action placement."}}};const{expect:l,userEvent:u,within:x}=__STORYBOOK_MODULE_TEST__,ua={title:"Patterns/Artifact Workspace",component:k,parameters:{layout:"padded",docs:{description:{component:"Controlled presentation for artifact lineage and required outcomes. The host owns filtering, relationships, route navigation and progress calculation. Card, Text, Icon and Button retain their public component contracts; only region colors and arrangement use ArtifactWorkspace tokens. Board, item and workflow summary accept cardAppearance to select the nested Card's public raised or outlined treatment; raised remains the default. No record creation automatically completes an outcome."}}},args:{title:"Lineage",description:"Every artifact in this project and how each led to the next."}};function j({empty:n=!1,actionsVisibility:a="always",recipeTitle:t="Chocolate ice cream",cardAppearance:i}){const[r,s]=y.useState(!1),[o,c]=y.useState(""),[d,f]=y.useState(!1);return e.jsxs(k,{title:"Project workbench",surface:i==="outlined"?"transparent":void 0,children:[e.jsxs(k,{surface:i==="outlined"?"transparent":void 0,title:"Lineage",description:"Every artifact in this project and how each led to the next.",actions:e.jsxs(m,{emphasis:"secondary",size:"small",children:["All ",n?0:1]}),children:[e.jsxs(q,{cardAppearance:i,"aria-label":"Project lineage",children:[e.jsx(g,{title:"Inputs",icon:e.jsx(P,{}),count:0,tone:"input",action:e.jsx(m,{size:"xxsmall",iconOnly:!0,emphasis:"ghost","aria-label":"Add input",onClick:()=>c("Add input"),children:e.jsx($,{})}),children:e.jsx(b,{children:"Nothing yet"})}),e.jsx(g,{title:"Concepts",icon:e.jsx(K,{}),count:0,tone:"concept",action:e.jsx(m,{size:"xxsmall",iconOnly:!0,emphasis:"ghost","aria-label":"Add concept",onClick:()=>c("Add concept"),children:e.jsx($,{})}),children:e.jsx(b,{children:"Nothing yet"})}),e.jsx(g,{title:"Recipes",icon:e.jsx(G,{}),count:n?0:1,tone:"recipe",children:n?e.jsx(b,{children:"Nothing yet"}):e.jsx(v,{cardAppearance:i,compact:i==="outlined",actionsVisibility:a,title:t,description:"Benchtop · 0 finished goods · BEN-001",onOpen:()=>c(t),marks:r&&e.jsx(E,{size:"small",children:"Starred"}),actions:e.jsx(m,{size:"xxsmall",iconOnly:!0,emphasis:r?"secondary":"ghost","aria-label":r?"Unstar recipe":"Star recipe","aria-pressed":r,onClick:()=>s(!r),children:e.jsx(Y,{})})})}),e.jsx(g,{title:"Finished goods",icon:e.jsx(ie,{}),count:0,tone:"finished-good",children:e.jsx(b,{children:"Nothing yet"})})]}),o&&e.jsxs(p,{role:"status",children:["Opened ",o]})]}),e.jsx(X,{cardAppearance:i,eyebrow:"Next step",title:d?"Validate a prototype":"Add an input",description:"Say what this project starts from: an idea, a customer brief, or a market opportunity.",meta:e.jsx(E,{children:"NPD"}),actions:e.jsxs(e.Fragment,{children:[e.jsx(m,{onClick:()=>c("Inputs"),children:"Open Inputs"}),e.jsxs(m,{emphasis:"secondary",onClick:()=>f(!d),children:[e.jsx(U,{}),d?"Reopen outcome":"Mark complete"]})]}),progress:e.jsxs(p,{weight:"semibold",children:[d?1:0," of 4"]}),steps:e.jsx(Q,{steps:[{id:"concept",label:"Concept and requirements approved",current:!d,status:d?"completed":"not_started"},{id:"prototype",label:"Prototype validated",current:d},{id:"manufacturing",label:"Manufacturing ready"},{id:"release",label:"Release approved"}],onStepClick:w=>c(`Outcome ${w}`)})})]})}const T={render:()=>e.jsx(j,{})},B={render:()=>e.jsx(j,{empty:!0})},R={render:()=>e.jsx(j,{cardAppearance:"outlined",actionsVisibility:"hover"}),parameters:{docs:{description:{story:"The real shared Card supplies an outlined surface for the board, its items and the workflow summary. The pattern changes no nested Card CSS, and all host-owned actions and state remain the same."}}},play:async({canvasElement:n})=>{const a=x(n);await u.click(a.getByRole("button",{name:"Chocolate ice cream"})),await l(a.getByRole("status")).toHaveTextContent("Opened Chocolate ice cream"),await u.click(a.getByRole("button",{name:"Mark complete"})),await l(a.getByRole("heading",{name:"Validate a prototype"})).toBeVisible()}},C={render:()=>e.jsx(q,{"aria-label":"Recipe configurations",children:e.jsx(g,{title:"Recipes",count:2,tone:"recipe",icon:e.jsx(G,{}),children:e.jsxs(v,{title:"Selected recipe",description:"Two processing configurations",marks:e.jsx(E,{children:"Selected"}),children:[e.jsx(v,{title:"Benchtop configuration",description:"Version 1"}),e.jsx(v,{title:"Pilot configuration",description:"Version 2"})]})})})},N={render:()=>e.jsx(j,{actionsVisibility:"hover"}),parameters:{docs:{description:{story:"Secondary actions appear on hover or keyboard focus. Touch devices, items without an opening action and compact cards in narrow stages keep controls visible. The shared Button owns its appearance."}}},play:async({canvasElement:n})=>{const a=x(n),t=a.getByRole("button",{name:"Chocolate ice cream"});t.focus(),await l(t).toHaveFocus(),await u.tab();const i=a.getByRole("button",{name:"Star recipe"});await l(i).toHaveFocus(),await u.keyboard("{Enter}"),await l(a.getByRole("button",{name:"Unstar recipe"})).toHaveAttribute("aria-pressed","true"),await l(a.queryByText("Opened Chocolate ice cream")).not.toBeInTheDocument()}};function oe(){const[n,a]=y.useState({}),[t,i]=y.useState(""),r=[{label:"Run feasibility",icon:e.jsx(P,{})},{label:"Suggest concepts",icon:e.jsx(K,{})},{label:"Create recipe",icon:e.jsx(re,{})}],s=[{title:"Oat breakfast bar",count:3},{title:"Protein snack",count:2},{title:"Fruit filling",count:1},{title:"Shared brief",count:0}];return e.jsx(q,{"aria-label":"Project inputs",cardAppearance:"outlined",children:e.jsxs(g,{title:"Inputs",icon:e.jsx(P,{}),tone:"input",count:s.length,children:[s.map(({title:o,count:c})=>e.jsx(v,{title:o,compact:!0,cardAppearance:"outlined",onOpen:()=>i(`Opened ${o}`),actionsVisibility:"hover",actions:c>0&&r.slice(0,c).map(({label:d,icon:f})=>e.jsx(m,{intent:"proxy-ai",size:"xxsmall",iconOnly:!0,"aria-label":`${d} for ${o}`,onClick:()=>i(`${d} for ${o}`),children:f},d)),marksPosition:"after-actions",marks:e.jsx(m,{emphasis:"ghost",size:"xsmall",iconOnly:!0,"aria-label":`Favorite ${o}`,"aria-pressed":!!n[o],onClick:()=>a(d=>({...d,[o]:!d[o]})),children:e.jsx(Y,{fill:n[o]?"currentColor":"none"})})},o)),t&&e.jsx(p,{role:"status",children:t})]})})}const S={render:()=>e.jsx(oe,{}),parameters:{docs:{description:{story:"1. Open a card from its title. 2. Tab through the available actions. 3. Toggle the final star. With marksPosition set to after-actions, stars stay aligned even when a reader has no edit actions."}}},play:async({canvasElement:n})=>{const a=x(n);a.getByRole("button",{name:"Oat breakfast bar"}).focus();const t=async i=>{await u.tab(),await l(a.getByRole("button",{name:i})).toHaveFocus()};await t("Run feasibility for Oat breakfast bar"),await t("Suggest concepts for Oat breakfast bar"),await t("Create recipe for Oat breakfast bar"),await t("Favorite Oat breakfast bar"),await u.keyboard("{Enter}"),await l(a.getByRole("button",{name:"Favorite Oat breakfast bar"})).toHaveAttribute("aria-pressed","true"),await l(a.queryByRole("status")).not.toBeInTheDocument()}},_={render:()=>e.jsx("div",{className:"pf-artifact-workspace-story-narrow",children:e.jsx("div",{className:"pf-artifact-workspace-story-narrow__frame",children:e.jsx(j,{cardAppearance:"outlined",actionsVisibility:"hover",recipeTitle:"Chocolate ice cream cone with cherries and a crunchy cocoa coating"})})}),parameters:{docs:{description:{story:"The stages stay in one row. Focus the lineage region and use the arrow keys to scroll. Below 15rem per stage, compact cards give the title and metadata the full width and show actions below. Star the recipe to see the badge alongside its action."}}},play:async({canvasElement:n})=>{const a=x(n),t=a.getByRole("region",{name:"Project lineage"});t.focus(),await l(t).toHaveFocus(),await Promise.all(["Inputs","Concepts","Recipes","Finished goods"].map(s=>l(a.getByRole("heading",{name:s})).toBeVisible()));const i=a.getByRole("button",{name:"Chocolate ice cream cone with cherries and a crunchy cocoa coating"}),r=i.closest("section");if(r?.clientWidth){const s=parseFloat(getComputedStyle(document.documentElement).fontSize);if(r.getBoundingClientRect().width<15*s){const o=a.getByRole("button",{name:"Star recipe"});await l(o).toBeVisible(),await l(o.getBoundingClientRect().top).toBeGreaterThanOrEqual(i.getBoundingClientRect().bottom)}}i.focus(),await u.tab(),await l(a.getByRole("button",{name:"Star recipe"})).toHaveFocus(),await u.keyboard("{Enter}"),await l(a.getByText("Starred")).toBeVisible(),await l(a.queryByRole("status")).not.toBeInTheDocument(),await u.click(i),await l(a.getByRole("status")).toHaveTextContent("Opened Chocolate ice cream cone with cherries and a crunchy cocoa coating"),await u.click(a.getByRole("button",{name:"Mark complete"})),await l(a.getByText("1 of 4")).toBeVisible()}},A={render:()=>e.jsx(k,{title:"Saved artwork",description:"The host supplies an image and accessible description; the workspace preserves its proportions.",children:e.jsx(J,{src:ne,alt:"Proxy Foods wordmark",caption:"Existing repository artwork used as a media fixture."})}),parameters:{docs:{description:{story:"Actual shared ArtifactWorkspaceImage. Images keep intrinsic proportions, shrink to their region and load lazily. The host owns generation, storage and errors; the component does not fetch a provider or invent an empty rendition."}}},play:async({canvasElement:n})=>{await l(x(n).getByRole("img",{name:"Proxy Foods wordmark"})).toHaveAttribute("loading","lazy"),await l(x(n).getByText("Existing repository artwork used as a media fixture.")).toBeVisible()}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <WorkspaceExample />
}`,...T.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <WorkspaceExample empty />
}`,...B.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <WorkspaceExample cardAppearance="outlined" actionsVisibility="hover" />,
  parameters: {
    docs: {
      description: {
        story: "The real shared Card supplies an outlined surface for the board, its items and the workflow summary. The pattern changes no nested Card CSS, and all host-owned actions and state remain the same."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "Chocolate ice cream"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Opened Chocolate ice cream");
    await userEvent.click(canvas.getByRole("button", {
      name: "Mark complete"
    }));
    await expect(canvas.getByRole("heading", {
      name: "Validate a prototype"
    })).toBeVisible();
  }
}`,...R.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => <ArtifactLineageBoard aria-label="Recipe configurations">
      <ArtifactLineageColumn title="Recipes" count={2} tone="recipe" icon={<FlaskConical />}>
        <ArtifactLineageItem title="Selected recipe" description="Two processing configurations" marks={<Badge>Selected</Badge>}>
          <ArtifactLineageItem title="Benchtop configuration" description="Version 1" />
          <ArtifactLineageItem title="Pilot configuration" description="Version 2" />
        </ArtifactLineageItem>
      </ArtifactLineageColumn>
    </ArtifactLineageBoard>
}`,...C.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => <WorkspaceExample actionsVisibility="hover" />,
  parameters: {
    docs: {
      description: {
        story: "Secondary actions appear on hover or keyboard focus. Touch devices, items without an opening action and compact cards in narrow stages keep controls visible. The shared Button owns its appearance."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const open = canvas.getByRole("button", {
      name: "Chocolate ice cream"
    });
    open.focus();
    await expect(open).toHaveFocus();
    await userEvent.tab();
    const star = canvas.getByRole("button", {
      name: "Star recipe"
    });
    await expect(star).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("button", {
      name: "Unstar recipe"
    })).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.queryByText("Opened Chocolate ice cream")).not.toBeInTheDocument();
  }
}`,...N.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => <TrailingFavoritesExample />,
  parameters: {
    docs: {
      description: {
        story: "1. Open a card from its title. 2. Tab through the available actions. 3. Toggle the final star. With marksPosition set to after-actions, stars stay aligned even when a reader has no edit actions."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    canvas.getByRole("button", {
      name: "Oat breakfast bar"
    }).focus();
    const tabTo = async (name: string) => {
      await userEvent.tab();
      await expect(canvas.getByRole("button", {
        name
      })).toHaveFocus();
    };
    await tabTo("Run feasibility for Oat breakfast bar");
    await tabTo("Suggest concepts for Oat breakfast bar");
    await tabTo("Create recipe for Oat breakfast bar");
    await tabTo("Favorite Oat breakfast bar");
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("button", {
      name: "Favorite Oat breakfast bar"
    })).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
  }
}`,...S.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => <div className="pf-artifact-workspace-story-narrow">
      <div className="pf-artifact-workspace-story-narrow__frame">
        <WorkspaceExample cardAppearance="outlined" actionsVisibility="hover" recipeTitle="Chocolate ice cream cone with cherries and a crunchy cocoa coating" />
      </div>
    </div>,
  parameters: {
    docs: {
      description: {
        story: "The stages stay in one row. Focus the lineage region and use the arrow keys to scroll. Below 15rem per stage, compact cards give the title and metadata the full width and show actions below. Star the recipe to see the badge alongside its action."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const viewport = canvas.getByRole("region", {
      name: "Project lineage"
    });
    viewport.focus();
    await expect(viewport).toHaveFocus();
    await Promise.all(["Inputs", "Concepts", "Recipes", "Finished goods"].map(name => expect(canvas.getByRole("heading", {
      name
    })).toBeVisible()));
    const open = canvas.getByRole("button", {
      name: "Chocolate ice cream cone with cherries and a crunchy cocoa coating"
    });
    const stage = open.closest("section");
    if (stage?.clientWidth) {
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
      if (stage.getBoundingClientRect().width < 15 * rem) {
        const action = canvas.getByRole("button", {
          name: "Star recipe"
        });
        await expect(action).toBeVisible();
        await expect(action.getBoundingClientRect().top).toBeGreaterThanOrEqual(open.getBoundingClientRect().bottom);
      }
    }
    open.focus();
    await userEvent.tab();
    await expect(canvas.getByRole("button", {
      name: "Star recipe"
    })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByText("Starred")).toBeVisible();
    await expect(canvas.queryByRole("status")).not.toBeInTheDocument();
    await userEvent.click(open);
    await expect(canvas.getByRole("status")).toHaveTextContent("Opened Chocolate ice cream cone with cherries and a crunchy cocoa coating");
    await userEvent.click(canvas.getByRole("button", {
      name: "Mark complete"
    }));
    await expect(canvas.getByText("1 of 4")).toBeVisible();
  }
}`,..._.parameters?.docs?.source}}};A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <ArtifactWorkspaceSection title="Saved artwork" description="The host supplies an image and accessible description; the workspace preserves its proportions.">
      <ArtifactWorkspaceImage src={proxyArtwork} alt="Proxy Foods wordmark" caption="Existing repository artwork used as a media fixture." />
    </ArtifactWorkspaceSection>,
  parameters: {
    docs: {
      description: {
        story: "Actual shared ArtifactWorkspaceImage. Images keep intrinsic proportions, shrink to their region and load lazily. The host owns generation, storage and errors; the component does not fetch a provider or invent an empty rendition."
      }
    }
  },
  play: async ({
    canvasElement
  }) => {
    await expect(within(canvasElement).getByRole("img", {
      name: "Proxy Foods wordmark"
    })).toHaveAttribute("loading", "lazy");
    await expect(within(canvasElement).getByText("Existing repository artwork used as a media fixture.")).toBeVisible();
  }
}`,...A.parameters?.docs?.source}}};const fa=["Playground","Empty","Outlined","GroupedItems","HoverActions","TrailingFavorites","Narrow","SavedArtifactImage"];export{B as Empty,C as GroupedItems,N as HoverActions,_ as Narrow,R as Outlined,T as Playground,A as SavedArtifactImage,S as TrailingFavorites,fa as __namedExportsOrder,ua as default};
