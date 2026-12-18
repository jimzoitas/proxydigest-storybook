import{r as v,j as r}from"./iframe-BpFKmz7z.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-QZ4z3t1l.js";import{B}from"./button-BaBq9nve.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-C2VaNlJo.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-kEuOIByx.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-idOjNrT8.js";import"./dialog-Ck5e7kjg.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BinCvWyo.js";import"./overlay-events-D8lqNvd7.js";import"./as-child-button-D-XwoxmC.js";import"./AlertDialogTrigger-b8R9IlwC.js";import"./DialogTrigger-umfqBIgN.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useRenderElement-BMpKdsTn.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Ck53_DJh.js";import"./useOnMount-Mi5DRSMw.js";import"./useAnimationFrame-CvOhL4WE.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CA8wQtHp.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./reason-parts-BymtMScj.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./useValueAsRef-DYOmnyV6.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./useTransitionStatus-BbSL-QeV.js";import"./useValueChanged-xSxq7zk2.js";import"./store-D2ezIuTN.js";import"./useButton-WPJiEmu4.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CBfEQRG-.js";import"./composite-DrRmP47D.js";import"./inertValue-C2-LQu7N.js";import"./usePopupHandleStore-DIryhsKI.js";import"./DialogRoot-D4itSp16.js";import"./x-BtUMLwYv.js";import"./createLucideIcon-BDbBdcHb.js";import"./popover-Df_mW_KB.js";import"./overlay-anchored-B1kGDO9O.js";import"./numeric-defaults-BBH2NAi5.js";import"./slot-B7BLI3ea.js";import"./useRender-Bjrjcuyc.js";import"./TooltipProvider-BxkHMMTL.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./PopoverPopup-CCWtH6G-.js";import"./useTriggerFocusGuards-D0_blpl-.js";import"./useTriggerSwitchTransition-qKDN0bhQ.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./PreviewCardPopup-DObOA8Gl.js";import"./use-group-length-CuOTZhAT.js";import"./thumbs-up-aAZTOfe_.js";import"./ban-B2tOFIqq.js";import"./index-B8k91cqS.js";import"./Indicator-CLoMpOeu.js";import"./Button-C5VpyF7Y.js";import"./loader-circle-CjRdXuYM.js";import"./index-BQtWxsvZ.js";import"./helpers-BmJ4CQu3.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BWpzqgu2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D6lEbhcu.js";import"./scale-grvC2Y8c.js";import"./flask-conical-BvS2sqsR.js";import"./square-pen-C8g81YxV.js";import"./index-B5sznqnw.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
