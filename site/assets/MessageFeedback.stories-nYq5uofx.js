import{r as v,j as r}from"./iframe-D1XMXMVg.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CT3PWikX.js";import{B}from"./button-D8XjA_Do.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-BLXhR-PB.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CkMq9-4P.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-Qr2fHC4b.js";import"./dialog-Bhbehz8W.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-fWwBq2Go.js";import"./overlay-events-Bphp2aY6.js";import"./as-child-button-JY1yNjS6.js";import"./AlertDialogTrigger-DIIPpQdb.js";import"./DialogTrigger-D-6kqRDo.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./useRenderElement-CzH-KrP4.js";import"./useOpenInteractionType-Cp8Vjric.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-COq3hpn1.js";import"./useOnMount-C9eVuHz_.js";import"./useAnimationFrame-R6obB7eH.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-jRRQ5eer.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./reason-parts-D9EROIDD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./useValueAsRef-CqCOhiDR.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./useValueChanged-DFdzJ76l.js";import"./store-wdEjx9Hz.js";import"./useButton-BeMChHjb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-BDcu4irX.js";import"./composite-DrRmP47D.js";import"./inertValue-BQtA9PrR.js";import"./usePopupHandleStore-CpN6HX14.js";import"./DialogRoot-2-5lk9Fl.js";import"./x-CTnaI4JO.js";import"./createLucideIcon-C-nU_vCi.js";import"./popover-sfpoDd9M.js";import"./overlay-anchored-Bv_8eOmF.js";import"./numeric-defaults-wITmVIrV.js";import"./slot-BIbB64vR.js";import"./useRender-Dg6aJJUH.js";import"./TooltipProvider-BTRaANBh.js";import"./safePolygon-CBUAyNpU.js";import"./useFocus-WlOstvRH.js";import"./FloatingPortalLite-Dusu2bd0.js";import"./usePositioner-Fs68_IoH.js";import"./DirectionContext-DPIK-gxx.js";import"./PopoverPopup-ElYPHggP.js";import"./useTriggerFocusGuards-BgVR1Wyg.js";import"./useTriggerSwitchTransition-C8v3C1U1.js";import"./useAnchoredPopupScrollLock-BbVaQhoo.js";import"./ToolbarRootContext-HJMCx8YT.js";import"./PreviewCardPopup-Cbf8hKBl.js";import"./use-group-length-DHNtdqQ8.js";import"./thumbs-up-CfO41goQ.js";import"./ban-CnSDgKyw.js";import"./index-B8k91cqS.js";import"./Indicator-B8EyvyGn.js";import"./Button-DnWkI3qD.js";import"./loader-circle-PjsXSpuq.js";import"./index-BQtWxsvZ.js";import"./helpers-CadwZyR6.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BP4Gl953.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BCQXbZ6y.js";import"./scale-Cijz0gKI.js";import"./flask-conical-CcyaiRSC.js";import"./square-pen-BzRq0p91.js";import"./index-CWvn8Jsc.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
