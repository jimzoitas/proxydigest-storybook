import{j as e,r as m}from"./iframe-C_NajCmv.js";import{A as v,a as B,b as C}from"./ai-composer-RkYqKK25.js";import{P as R,a as E,b as k}from"./prompt-input-FEtLq-4n.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Ban40c9X.js";import"./preload-helper-PPVm8Dsz.js";import"./button-ByUpWsI0.js";import"./indicator-Dp5lM_tX.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BS5N4hD0.js";import"./useButton-BfMGQ_qT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Bj64rDrn.js";import"./useRenderElement-Oky_yZGk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-EaYISQpa.js";import"./createLucideIcon-ByL-zeXo.js";import"./square-CtJ6fqZO.js";import"./arrow-up-BAtvdlb6.js";import"./select-CD87cYx8.js";/* empty css                    */import"./chevron-down-CjH_bgPB.js";import"./floating-BNEmHnI0.js";import"./check-BrgJQX22.js";import"./icon-BQVmZgcI.js";import"./SelectSeparator-wi--Q-8e.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-D4YpVgs_.js";import"./reason-parts-j7CBh-oR.js";import"./FloatingRootStore-Bvjnv4X8.js";import"./useOpenChangeComplete-Dh_an8cN.js";import"./index-CS6ffT-t.js";import"./index-VV9ZD8Pt.js";import"./useAnimationFrame-Bz7C0rTf.js";import"./useOnMount-C2vAr-ka.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-AoiImyjh.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CcbTaWZo.js";import"./with-selector-DZhfx1XJ.js";import"./useTimeout-D1FrifUv.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C31eigT1.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DNtk2p5N.js";import"./useValueAsRef-QHKzMfH4.js";import"./useSetFieldFocused-DTkq8-tc.js";import"./useBaseUiId-D_BajZXG.js";import"./getPseudoElementBounds--zwxbN0H.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Ckbowpbr.js";import"./useOpenInteractionType-CZGIxFvd.js";import"./useTypeahead-BmLLaDij.js";import"./inertValue-DsPTeTQ3.js";import"./CompositeList-BSdsNehq.js";import"./useCompositeListItem-LJxCZtbT.js";import"./usePositioner-CSs8aGmG.js";import"./DirectionContext-sU5yFv96.js";import"./useAnchoredPopupScrollLock-5OtsMAjx.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-kLoJlMCJ.js";import"./composite-DrRmP47D.js";import"./CSPContext-BnPqjgxb.js";import"./sparkles-Dh82XKMY.js";import"./text-BJg_QKvV.js";import"./useRender-BljVlRtP.js";import"./paperclip-DhAyoZf5.js";import"./plus-B10Nzzsh.js";import"./book-open-A718h5Hz.js";import"./book-CD8leCph.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-DLg7hWFO.js";import"./TooltipProvider-BRIhHmOY.js";import"./store-B0fGSfLv.js";import"./safePolygon-BDTHIObP.js";import"./useFocus-RQnf9PLX.js";import"./usePopupHandleStore-BP_EayYV.js";import"./FloatingPortalLite-Db8jg2R2.js";import"./textarea-Cc2kFXoS.js";import"./menu-parts-wNlS_CMB.js";import"./chevron-right-CD65r14u.js";import"./circle-Dbim8Hlp.js";import"./MenuSubmenuTrigger-DEulNa67.js";import"./useTriggerSwitchTransition-ilO0ZESH.js";import"./getHighlightReason-CPiRrG55.js";import"./Separator-CO_aQLDA.js";import"./input-D4pgb-or.js";import"./Input-Dq2VtTyZ.js";import"./MenuList-Dw5WiyWG.js";import"./CompositeItem-CZoa-JJ1.js";import"./useCompositeItem-DbynnW85.js";import"./useTriggerFocusGuards-DQ522134.js";import"./filter-BIqQgrRQ.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DiLHWoYx.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Ct=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Ct as __namedExportsOrder,Bt as default};
