import{r as v,j as r}from"./iframe-C9X2rscR.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DmQnKFO5.js";import{B}from"./button-C5KG3TLr.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-CT_W0npF.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BSErk8i3.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-B4OnQEWf.js";import"./dialog-Cc8cWVHc.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Bit0YZyp.js";import"./overlay-events-WM2pYjXF.js";import"./as-child-button-Blv1_hnW.js";import"./AlertDialogTrigger-DCXdYspF.js";import"./DialogTrigger-w1_sDQGq.js";import"./useIsoLayoutEffect-BCaNLONu.js";import"./useRenderElement-BF1zfwAb.js";import"./useOpenInteractionType-C3Au6N_Y.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DYneosaP.js";import"./useOnMount-BiU4gdj1.js";import"./useAnimationFrame-ByqeIwlU.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Ds1B4rqE.js";import"./index-rqKAmDQC.js";import"./index-B5BZtPXg.js";import"./reason-parts-DMWqSN9D.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C3QiaH1K.js";import"./with-selector-B8Dkk0Cf.js";import"./useValueAsRef-BBHwHjBc.js";import"./FloatingRootStore-QpSR1wqQ.js";import"./useOpenChangeComplete-BVy9QO2z.js";import"./useTransitionStatus-DSUSpoRc.js";import"./useValueChanged-By-tcXQY.js";import"./store-DrBbQ5oQ.js";import"./useButton-B4Ehj8gX.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CaaBanrM.js";import"./composite-DrRmP47D.js";import"./inertValue-CFa0BrIc.js";import"./usePopupHandleStore-BpCHfbCx.js";import"./DialogRoot-CB1hFNwQ.js";import"./x-DX35tw06.js";import"./createLucideIcon-DcyWcAAE.js";import"./popover-eqyBpTs6.js";import"./overlay-anchored-D6iicc4R.js";import"./numeric-defaults-Da8AK_45.js";import"./slot-hnDq8bSo.js";import"./useRender-CT2J83i_.js";import"./TooltipProvider-DBVuqlRE.js";import"./safePolygon-ByWRx4ub.js";import"./useFocus-EIH8P9xA.js";import"./FloatingPortalLite-CJszSQCF.js";import"./usePositioner-D3dCigVI.js";import"./DirectionContext-gMVQnqdx.js";import"./PopoverPopup-zNh1yKgh.js";import"./useTriggerFocusGuards-Dq20G9l7.js";import"./useTriggerSwitchTransition-BtrriDPy.js";import"./useAnchoredPopupScrollLock-BSOrfz2L.js";import"./ToolbarRootContext-CdxidW3-.js";import"./PreviewCardPopup-CARGrIJn.js";import"./use-group-length-t4skpaEG.js";import"./thumbs-up-CTDE549j.js";import"./ban-BdUYuDPm.js";import"./index-B8k91cqS.js";import"./Indicator-Bstou-Qc.js";import"./Button-25jaFS2X.js";import"./loader-circle-DahMtjSj.js";import"./index-BQtWxsvZ.js";import"./helpers-B6T7MK9L.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-xIkx4mkh.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Wb2iB5rG.js";import"./scale-DA558pvw.js";import"./flask-conical-Bh6YmhLJ.js";import"./square-pen-63X3f6Yi.js";import"./index-CGY8biYS.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
