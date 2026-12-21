import{r as v,j as r}from"./iframe-BShXrneM.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DJq4ESwc.js";import{B}from"./button-BxIHG4pN.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-D8ZG7-YV.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-d_klvzDG.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-C3MvLXEz.js";import"./dialog-xW162Tny.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CNRddGN8.js";import"./overlay-events-syoNUo7t.js";import"./as-child-button-DuxYtfnt.js";import"./AlertDialogTrigger-BA7Y2hSw.js";import"./DialogTrigger-Db_nLih7.js";import"./useIsoLayoutEffect-DVYm4xjf.js";import"./useRenderElement-DuMzNHJd.js";import"./useOpenInteractionType-CfWyHij6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DzScB44P.js";import"./useOnMount-DeHNLZXd.js";import"./useAnimationFrame-CJbIQ794.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DsYUZiZV.js";import"./index-By73rpy1.js";import"./index-wyukhVK-.js";import"./reason-parts-BdeZAc8Z.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C1ncqkaL.js";import"./with-selector-DRuf0M_r.js";import"./useValueAsRef-DesQEiyj.js";import"./FloatingRootStore-BM1xKx_d.js";import"./useOpenChangeComplete-DzRKlkcP.js";import"./useTransitionStatus-CxXVoRn0.js";import"./useValueChanged-Cp5AqgY1.js";import"./store-CrdniPdT.js";import"./useButton-Dc0Vk7TR.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-8nHb-tA0.js";import"./composite-DrRmP47D.js";import"./inertValue-DXlS1rkW.js";import"./usePopupHandleStore-DkH66gze.js";import"./DialogRoot-Bds7jC3q.js";import"./x-BopvEAqy.js";import"./createLucideIcon-_ylqrHef.js";import"./popover-C2uSUYhe.js";import"./overlay-anchored-CFg8slvj.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-CrWo9Esu.js";import"./useRender-u0gAJH20.js";import"./TooltipProvider-CTBnjZT4.js";import"./safePolygon-DxBAJ0Jh.js";import"./useFocus-By52VOKD.js";import"./FloatingPortalLite-BnpSq7C0.js";import"./usePositioner-HsSXM_wV.js";import"./DirectionContext-XpQRyNOS.js";import"./PopoverPopup-Bf1j8WXz.js";import"./useTriggerFocusGuards-BpiAKEsc.js";import"./useTriggerSwitchTransition-B50ryPDu.js";import"./useAnchoredPopupScrollLock-CcxPpN17.js";import"./ToolbarRootContext-YQaKc-RT.js";import"./PreviewCardPopup-s3Jag0U8.js";import"./use-group-length-CxU6Iz_O.js";import"./thumbs-up-CpCifvMx.js";import"./ban-CMR3ptQV.js";import"./index-B8k91cqS.js";import"./Indicator-DHZPmzqO.js";import"./Button-DXBuRcX5.js";import"./loader-circle-8FhFwU7C.js";import"./index-BQtWxsvZ.js";import"./helpers-DIekhr3U.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-C1bzZSvg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DMUlTv66.js";import"./scale-DEEqnEOF.js";import"./flask-conical-Cib6ClkC.js";import"./square-pen-ChUHp8v8.js";import"./index-BWrNcJCY.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
