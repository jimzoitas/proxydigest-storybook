import{j as e,r as x}from"./iframe-DgB6_TQn.js";import{p as J}from"./proxyLogo-DyzXEHuK.js";import{c as u}from"./cn-M6QGW1UD.js";import{I as V}from"./icon-BLk1cj99.js";import{T as d}from"./text-CrBg1pKr.js";import{C as P}from"./card-lGrVrNLP.js";import{B as f}from"./button-BYpy7_0f.js";import{C as z}from"./check-0JizNWcx.js";import{B as A}from"./badge-hhxCgjr9.js";import{F as M}from"./flask-conical-DF-rwV7P.js";import{L as Q}from"./lightbulb-BXxZRkDI.js";import{S as X}from"./sparkles-B-mqO01y.js";import{S as Z}from"./star-BVZ36WBU.js";import{P as ee}from"./package-CAfwo50b.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./tooltip-BVIk_caE.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-nxcAsF1S.js";import"./ReactStore-SLjl9BE6.js";import"./index-DK8n_Vxq.js";import"./index-Pet-nxD3.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Cw7sl8gW.js";import"./useIsoLayoutEffect-Dc0UGiSO.js";import"./useRenderElement-L_-yD4f7.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CSF73IXJ.js";import"./with-selector-BNsFD6wy.js";import"./FloatingRootStore-Djryj_2k.js";import"./useOpenChangeComplete-BVDd5HP9.js";import"./useAnimationFrame-SQxk_Z1v.js";import"./useOnMount-BgM4xoak.js";import"./useTimeout-DppTVTR8.js";import"./useTransitionStatus-CLHSlF_w.js";import"./store-Er4ncidu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-3Oslc7er.js";import"./useBaseUiId-3pqkkew4.js";import"./safePolygon-fv21I3f9.js";import"./useFocus-f93FTCpx.js";import"./usePopupHandleStore-Cqg31e2n.js";import"./FloatingPortalLite-DgVVKKJJ.js";import"./usePositioner-BEY3sxSO.js";import"./DirectionContext-35IpxPxF.js";import"./useRender-puqXFuZz.js";import"./indicator-USmZh3Rc.js";import"./Button-CeAO5RHw.js";import"./useButton-CMZIgM82.js";import"./loader-circle-DW3M_S2k.js";import"./createLucideIcon-CtGtz6aO.js";import"./x-qDFVgAhg.js";function b({title:a,description:t,icon:n,actions:i,surface:r="canvas",children:o,className:s,...p}){return e.jsxs("section",{className:u("pf-artifact-workspace-section",s),"data-surface":r,...p,children:[(a||i)&&e.jsxs("div",{className:"pf-artifact-workspace-section__heading",children:[a&&e.jsxs("div",{className:"pf-artifact-workspace-inline",children:[n&&e.jsx(V,{size:"small","data-pf-component":"Icon",children:n}),e.jsx(d,{render:e.jsx("h2",{}),variant:"subtitle","data-pf-component":"Text",children:a})]}),i&&e.jsx("div",{className:"pf-artifact-workspace-actions",children:i})]}),t&&e.jsx(d,{variant:"body",tone:"muted","data-pf-component":"Text",children:t}),o]})}function D({alt:a,caption:t,className:n,loading:i="lazy",...r}){return e.jsxs("figure",{className:"pf-artifact-workspace-image",children:[e.jsx("img",{...r,alt:a,loading:i,className:u("pf-artifact-workspace-image__content",n)}),t?e.jsx(d,{render:e.jsx("figcaption",{}),variant:"caption",tone:"muted",children:t}):null]})}function F({children:a,edges:t,cardAppearance:n,className:i,"aria-label":r,"aria-labelledby":o,...s}){return e.jsx(P,{appearance:n,"data-pf-component":"Card",children:e.jsx("div",{className:"pf-artifact-lineage-viewport",role:r||o?"region":void 0,"aria-label":r,"aria-labelledby":o,tabIndex:0,children:e.jsxs("div",{className:u("pf-artifact-lineage-board",i),...s,children:[t&&e.jsx("div",{className:"pf-artifact-lineage-board__edges","aria-hidden":"true",children:t}),e.jsx("div",{className:"pf-artifact-lineage-board__columns",children:a})]})})})}function g({title:a,icon:t,count:n,action:i,tone:r,children:o,className:s,...p}){return e.jsxs("section",{className:u("pf-artifact-lineage-column",s),"data-tone":r,...p,children:[e.jsxs("div",{className:"pf-artifact-lineage-column__heading",children:[e.jsxs("div",{className:"pf-artifact-workspace-inline",children:[t&&e.jsx("span",{className:"pf-artifact-lineage-column__icon",children:e.jsx(V,{size:"small","data-pf-component":"Icon",children:t})}),e.jsx(d,{render:e.jsx("h3",{}),variant:"subtitle","data-pf-component":"Text",children:a}),n!==void 0&&e.jsx("span",{className:"pf-artifact-lineage-column__count",children:n})]}),i]}),e.jsx("div",{className:"pf-artifact-lineage-column__items",children:o})]})}function v({title:a,description:t,compact:n=!1,actions:i,actionsVisibility:r="always",marks:o,onOpen:s,highlighted:p,muted:l,linked:h,cardAppearance:y,children:E,className:q,onClick:K,...Y}){const L=x.useId(),W=x.useId(),H=n&&e.jsxs("span",{className:"pf-artifact-lineage-item__copy",children:[e.jsx(d,{render:e.jsx("span",{}),id:L,variant:"body-compact",weight:"medium","data-pf-component":"Text",children:a}),t&&e.jsx(d,{render:e.jsx("span",{}),id:W,variant:"caption",tone:"muted","data-pf-component":"Text",children:t})]}),$=I=>{if(K?.(I),I.defaultPrevented||!s)return;const O=I.target;O instanceof Element&&O.closest("button,a,input,select,textarea,[role='button'],[role='menuitem']")||s()};return e.jsx(P,{appearance:y,"data-pf-component":"Card",children:e.jsxs("div",{className:u("pf-artifact-lineage-item",q),"data-highlighted":p||void 0,"data-muted":l||void 0,"data-linked":h||void 0,"data-compact":n||void 0,"data-actions-visibility":s?r:"always",onClick:$,...Y,children:[e.jsxs("div",{className:"pf-artifact-lineage-item__heading",children:[s?e.jsx(f,{emphasis:"link",linkUnderline:"interaction",size:n?"medium":"small","aria-labelledby":n?L:void 0,"aria-describedby":n&&t?W:void 0,wrapLabel:!0,onClick:s,"data-pf-component":"Button",children:H||a}):H||e.jsx(d,{variant:"body",weight:"medium",tone:l?"muted":"default","data-pf-component":"Text",children:a}),o&&e.jsx("div",{className:"pf-artifact-workspace-inline",children:o}),i&&e.jsx("div",{className:"pf-artifact-workspace-actions",children:i})]}),!n&&t&&e.jsx(d,{variant:"body",tone:"muted","data-pf-component":"Text",children:t}),E]})})}function w({children:a,className:t,...n}){return e.jsx("div",{className:u("pf-artifact-lineage-empty",t),...n,children:e.jsx(d,{variant:"body",tone:"muted","data-pf-component":"Text",children:a})})}function U({steps:a,onStepClick:t,className:n,...i}){return e.jsx("ol",{className:u("pf-artifact-workflow-steps",n),...i,children:a.map((r,o)=>e.jsx("li",{children:e.jsxs(f,{size:"small",wrapLabel:!0,emphasis:r.current?"secondary":"ghost","aria-current":r.current?"step":void 0,title:r.hint,onClick:()=>t?.(r.id),"data-pf-component":"Button",children:[r.status==="completed"?e.jsx(V,{size:"small",children:e.jsx(z,{})}):e.jsx(A,{children:o+1}),r.label]})},r.id))})}function G({eyebrow:a,title:t,description:n,meta:i,actions:r,progress:o,steps:s,detailsToggle:p,details:l,cardAppearance:h,className:y,children:E,...q}){return e.jsx(P,{appearance:h,"data-pf-component":"Card",children:e.jsxs("section",{className:u("pf-artifact-workflow",y),"data-card-appearance":h,...q,children:[e.jsxs("div",{className:"pf-artifact-workflow__body",children:[e.jsxs("div",{className:"pf-artifact-workflow__copy",children:[e.jsxs("div",{className:"pf-artifact-workspace-inline",children:[a&&e.jsx(d,{variant:"caption",weight:"semibold",tone:"muted","data-pf-component":"Text",children:a}),e.jsx(d,{render:e.jsx("h2",{}),variant:"subtitle","data-pf-component":"Text",children:t}),i]}),n&&e.jsx(d,{variant:"body",tone:"muted","data-pf-component":"Text",children:n}),E]}),r&&e.jsx("div",{className:"pf-artifact-workspace-actions",children:r})]}),(o||s||p)&&e.jsxs("div",{className:"pf-artifact-workflow__footer",children:[o&&e.jsx("div",{children:o}),s&&e.jsx("div",{className:"pf-artifact-workflow__steps",children:s}),p]}),l&&e.jsx("div",{className:"pf-artifact-workflow__details",children:l})]})})}b.__docgenInfo={description:"A named artifact region. The host supplies data, filtering and actions.",methods:[],displayName:"ArtifactWorkspaceSection",props:{title:{required:!1,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:""},surface:{required:!1,tsType:{name:"union",raw:'"canvas" | "transparent"',elements:[{name:"literal",value:'"canvas"'},{name:"literal",value:'"transparent"'}]},description:"Transparent regions reveal their host canvas; canvas retains the default surface.",defaultValue:{value:'"canvas"',computed:!1}}}};D.__docgenInfo={description:"An artifact image at its intrinsic proportions, constrained to its available region.",methods:[],displayName:"ArtifactWorkspaceImage",props:{alt:{required:!0,tsType:{name:"string"},description:"Meaningful description of this authored artifact. The host owns the source and lifecycle."},caption:{required:!1,tsType:{name:"ReactNode"},description:""},loading:{defaultValue:{value:'"lazy"',computed:!1},required:!1}}};F.__docgenInfo={description:"The scroll viewport stays outside the host-measured connector plane.",methods:[],displayName:"ArtifactLineageBoard",props:{edges:{required:!1,tsType:{name:"ReactNode"},description:""},cardAppearance:{required:!1,tsType:{name:'intersection["appearance"]',raw:'CardProps["appearance"]'},description:"Public Card presentation; the existing raised appearance remains the default."}}};g.__docgenInfo={description:"",methods:[],displayName:"ArtifactLineageColumn",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""},icon:{required:!1,tsType:{name:"ReactNode"},description:""},count:{required:!1,tsType:{name:"ReactNode"},description:""},action:{required:!1,tsType:{name:"ReactNode"},description:""},tone:{required:!1,tsType:{name:"union",raw:'"input" | "concept" | "recipe" | "finished-good"',elements:[{name:"literal",value:'"input"'},{name:"literal",value:'"concept"'},{name:"literal",value:'"recipe"'},{name:"literal",value:'"finished-good"'}]},description:""}}};v.__docgenInfo={description:`The title is the keyboard-accessible action; sibling actions remain separate
buttons. Clicking non-interactive card space invokes the same host callback.`,methods:[],displayName:"ArtifactLineageItem",props:{title:{required:!0,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},compact:{required:!1,tsType:{name:"boolean"},description:"Place a short, non-interactive metadata line directly under the title.",defaultValue:{value:"false",computed:!1}},actions:{required:!1,tsType:{name:"ReactNode"},description:""},actionsVisibility:{required:!1,tsType:{name:"union",raw:'"always" | "hover"',elements:[{name:"literal",value:'"always"'},{name:"literal",value:'"hover"'}]},description:"Reveal secondary actions on hover/focus; touch and static titles keep them visible.",defaultValue:{value:'"always"',computed:!1}},marks:{required:!1,tsType:{name:"ReactNode"},description:""},onOpen:{required:!1,tsType:{name:"signature",type:"function",raw:"() => void",signature:{arguments:[],return:{name:"void"}}},description:""},highlighted:{required:!1,tsType:{name:"boolean"},description:""},muted:{required:!1,tsType:{name:"boolean"},description:""},linked:{required:!1,tsType:{name:"boolean"},description:""},cardAppearance:{required:!1,tsType:{name:'intersection["appearance"]',raw:'CardProps["appearance"]'},description:"Select the nested Card presentation without overriding its internals."}}};w.__docgenInfo={description:"",methods:[],displayName:"ArtifactLineageEmpty"};U.__docgenInfo={description:"",methods:[],displayName:"ArtifactWorkflowSteps",props:{steps:{required:!0,tsType:{name:"unknown"},description:""},onStepClick:{required:!1,tsType:{name:"signature",type:"function",raw:"(id: string) => void",signature:{arguments:[{type:{name:"string"},name:"id"}],return:{name:"void"}}},description:""}}};G.__docgenInfo={description:"Next action and outcome summary; status calculation stays in application code.",methods:[],displayName:"ArtifactWorkflowSummary",props:{eyebrow:{required:!1,tsType:{name:"ReactNode"},description:""},title:{required:!0,tsType:{name:"ReactNode"},description:""},description:{required:!1,tsType:{name:"ReactNode"},description:""},meta:{required:!1,tsType:{name:"ReactNode"},description:""},actions:{required:!1,tsType:{name:"ReactNode"},description:""},progress:{required:!1,tsType:{name:"ReactNode"},description:""},steps:{required:!1,tsType:{name:"ReactNode"},description:""},detailsToggle:{required:!1,tsType:{name:"ReactNode"},description:""},details:{required:!1,tsType:{name:"ReactNode"},description:""},cardAppearance:{required:!1,tsType:{name:'intersection["appearance"]',raw:'CardProps["appearance"]'},description:"Public Card presentation; does not change workflow state or action placement."}}};const{expect:c,userEvent:m,within:k}=__STORYBOOK_MODULE_TEST__,it={title:"Patterns/Artifact Workspace",component:b,parameters:{layout:"padded",docs:{description:{component:"Controlled presentation for artifact lineage and required outcomes. The host owns filtering, relationships, route navigation and progress calculation. Card, Text, Icon and Button retain their public component contracts; only region colors and arrangement use ArtifactWorkspace tokens. Board, item and workflow summary accept cardAppearance to select the nested Card's public raised or outlined treatment; raised remains the default. No record creation automatically completes an outcome."}}},args:{title:"Lineage",description:"Every artifact in this project and how each led to the next."}};function j({empty:a=!1,actionsVisibility:t="always",recipeTitle:n="Chocolate ice cream",cardAppearance:i}){const[r,o]=x.useState(!1),[s,p]=x.useState(""),[l,h]=x.useState(!1);return e.jsxs(b,{title:"Project workbench",surface:i==="outlined"?"transparent":void 0,children:[e.jsxs(b,{surface:i==="outlined"?"transparent":void 0,title:"Lineage",description:"Every artifact in this project and how each led to the next.",actions:e.jsxs(f,{emphasis:"secondary",size:"small",children:["All ",a?0:1]}),children:[e.jsxs(F,{cardAppearance:i,"aria-label":"Project lineage",children:[e.jsx(g,{title:"Inputs",icon:e.jsx(Q,{}),count:0,tone:"input",children:e.jsx(w,{children:"Nothing yet"})}),e.jsx(g,{title:"Concepts",icon:e.jsx(X,{}),count:0,tone:"concept",children:e.jsx(w,{children:"Nothing yet"})}),e.jsx(g,{title:"Recipes",icon:e.jsx(M,{}),count:a?0:1,tone:"recipe",children:a?e.jsx(w,{children:"Nothing yet"}):e.jsx(v,{cardAppearance:i,compact:i==="outlined",actionsVisibility:t,title:n,description:"Benchtop · 0 finished goods · BEN-001",onOpen:()=>p(n),marks:r&&e.jsx(A,{size:"small",children:"Starred"}),actions:e.jsx(f,{size:"xxsmall",iconOnly:!0,emphasis:r?"secondary":"ghost","aria-label":r?"Unstar recipe":"Star recipe","aria-pressed":r,onClick:()=>o(!r),children:e.jsx(Z,{})})})}),e.jsx(g,{title:"Finished goods",icon:e.jsx(ee,{}),count:0,tone:"finished-good",children:e.jsx(w,{children:"Nothing yet"})})]}),s&&e.jsxs(d,{role:"status",children:["Opened ",s]})]}),e.jsx(G,{cardAppearance:i,eyebrow:"Next step",title:l?"Validate a prototype":"Add an input",description:"Say what this project starts from: an idea, a customer brief, or a market opportunity.",meta:e.jsx(A,{children:"NPD"}),actions:e.jsxs(e.Fragment,{children:[e.jsx(f,{onClick:()=>p("Inputs"),children:"Open Inputs"}),e.jsxs(f,{emphasis:"secondary",onClick:()=>h(!l),children:[e.jsx(z,{}),l?"Reopen outcome":"Mark complete"]})]}),progress:e.jsxs(d,{weight:"semibold",children:[l?1:0," of 4"]}),steps:e.jsx(U,{steps:[{id:"concept",label:"Concept and requirements approved",current:!l,status:l?"completed":"not_started"},{id:"prototype",label:"Prototype validated",current:l},{id:"manufacturing",label:"Manufacturing ready"},{id:"release",label:"Release approved"}],onStepClick:y=>p(`Outcome ${y}`)})})]})}const T={render:()=>e.jsx(j,{})},B={render:()=>e.jsx(j,{empty:!0})},N={render:()=>e.jsx(j,{cardAppearance:"outlined",actionsVisibility:"hover"}),parameters:{docs:{description:{story:"The real shared Card supplies an outlined surface for the board, its items and the workflow summary. The pattern changes no nested Card CSS, and all host-owned actions and state remain the same."}}},play:async({canvasElement:a})=>{const t=k(a);await m.click(t.getByRole("button",{name:"Chocolate ice cream"})),await c(t.getByRole("status")).toHaveTextContent("Opened Chocolate ice cream"),await m.click(t.getByRole("button",{name:"Mark complete"})),await c(t.getByRole("heading",{name:"Validate a prototype"})).toBeVisible()}},R={render:()=>e.jsx(F,{"aria-label":"Recipe configurations",children:e.jsx(g,{title:"Recipes",count:2,tone:"recipe",icon:e.jsx(M,{}),children:e.jsxs(v,{title:"Selected recipe",description:"Two processing configurations",marks:e.jsx(A,{children:"Selected"}),children:[e.jsx(v,{title:"Benchtop configuration",description:"Version 1"}),e.jsx(v,{title:"Pilot configuration",description:"Version 2"})]})})})},C={render:()=>e.jsx(j,{actionsVisibility:"hover"}),parameters:{docs:{description:{story:"Secondary actions appear on hover or keyboard focus. Touch devices, items without an opening action and compact cards in narrow stages keep controls visible. The shared Button owns its appearance."}}},play:async({canvasElement:a})=>{const t=k(a),n=t.getByRole("button",{name:"Chocolate ice cream"});n.focus(),await c(n).toHaveFocus(),await m.tab();const i=t.getByRole("button",{name:"Star recipe"});await c(i).toHaveFocus(),await m.keyboard("{Enter}"),await c(t.getByRole("button",{name:"Unstar recipe"})).toHaveAttribute("aria-pressed","true"),await c(t.queryByText("Opened Chocolate ice cream")).not.toBeInTheDocument()}},S={render:()=>e.jsx("div",{className:"pf-artifact-workspace-story-narrow",children:e.jsx("div",{className:"pf-artifact-workspace-story-narrow__frame",children:e.jsx(j,{cardAppearance:"outlined",actionsVisibility:"hover",recipeTitle:"Chocolate ice cream cone with cherries and a crunchy cocoa coating"})})}),parameters:{docs:{description:{story:"The stages stay in one row. Focus the lineage region and use the arrow keys to scroll. Below 15rem per stage, compact cards give the title and metadata the full width and show actions below. Star the recipe to see the badge alongside its action."}}},play:async({canvasElement:a})=>{const t=k(a),n=t.getByRole("region",{name:"Project lineage"});n.focus(),await c(n).toHaveFocus(),await Promise.all(["Inputs","Concepts","Recipes","Finished goods"].map(o=>c(t.getByRole("heading",{name:o})).toBeVisible()));const i=t.getByRole("button",{name:"Chocolate ice cream cone with cherries and a crunchy cocoa coating"}),r=i.closest("section");if(r?.clientWidth){const o=parseFloat(getComputedStyle(document.documentElement).fontSize);if(r.getBoundingClientRect().width<15*o){const s=t.getByRole("button",{name:"Star recipe"});await c(s).toBeVisible(),await c(s.getBoundingClientRect().top).toBeGreaterThanOrEqual(i.getBoundingClientRect().bottom)}}i.focus(),await m.tab(),await c(t.getByRole("button",{name:"Star recipe"})).toHaveFocus(),await m.keyboard("{Enter}"),await c(t.getByText("Starred")).toBeVisible(),await c(t.queryByRole("status")).not.toBeInTheDocument(),await m.click(i),await c(t.getByRole("status")).toHaveTextContent("Opened Chocolate ice cream cone with cherries and a crunchy cocoa coating"),await m.click(t.getByRole("button",{name:"Mark complete"})),await c(t.getByText("1 of 4")).toBeVisible()}},_={render:()=>e.jsx(b,{title:"Saved artwork",description:"The host supplies an image and accessible description; the workspace preserves its proportions.",children:e.jsx(D,{src:J,alt:"Proxy Foods wordmark",caption:"Existing repository artwork used as a media fixture."})}),parameters:{docs:{description:{story:"Actual shared ArtifactWorkspaceImage. Images keep intrinsic proportions, shrink to their region and load lazily. The host owns generation, storage and errors; the component does not fetch a provider or invent an empty rendition."}}},play:async({canvasElement:a})=>{await c(k(a).getByRole("img",{name:"Proxy Foods wordmark"})).toHaveAttribute("loading","lazy"),await c(k(a).getByText("Existing repository artwork used as a media fixture.")).toBeVisible()}};T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => <WorkspaceExample />
}`,...T.parameters?.docs?.source}}};B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => <WorkspaceExample empty />
}`,...B.parameters?.docs?.source}}};N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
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
}`,...N.parameters?.docs?.source}}};R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => <ArtifactLineageBoard aria-label="Recipe configurations">
      <ArtifactLineageColumn title="Recipes" count={2} tone="recipe" icon={<FlaskConical />}>
        <ArtifactLineageItem title="Selected recipe" description="Two processing configurations" marks={<Badge>Selected</Badge>}>
          <ArtifactLineageItem title="Benchtop configuration" description="Version 1" />
          <ArtifactLineageItem title="Pilot configuration" description="Version 2" />
        </ArtifactLineageItem>
      </ArtifactLineageColumn>
    </ArtifactLineageBoard>
}`,...R.parameters?.docs?.source}}};C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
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
}`,...C.parameters?.docs?.source}}};S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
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
}`,...S.parameters?.docs?.source}}};_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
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
}`,..._.parameters?.docs?.source}}};const rt=["Playground","Empty","Outlined","GroupedItems","HoverActions","Narrow","SavedArtifactImage"];export{B as Empty,R as GroupedItems,C as HoverActions,S as Narrow,N as Outlined,T as Playground,_ as SavedArtifactImage,rt as __namedExportsOrder,it as default};
