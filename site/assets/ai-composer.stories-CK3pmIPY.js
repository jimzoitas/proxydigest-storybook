import{j as e,r as m}from"./iframe-BpFKmz7z.js";import{A as v,a as B,b as C}from"./ai-composer-04AUQrZF.js";import{P as R,a as E,b as k}from"./prompt-input-BCb2bcKh.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-C5Si2p1o.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BDCcxm07.js";import"./indicator-0NHGkrsS.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-C5VpyF7Y.js";import"./useButton-WPJiEmu4.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-wePfY-jZ.js";import"./useRenderElement-BMpKdsTn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CjRdXuYM.js";import"./createLucideIcon-BDbBdcHb.js";import"./square-DMOFauD-.js";import"./arrow-up-DhsTmini.js";import"./select-DPG_TRl-.js";/* empty css                    */import"./chevron-down-DgCYgmX1.js";import"./floating-BNEmHnI0.js";import"./check-DPBHXsiY.js";import"./icon-CfBqEQv6.js";import"./SelectSeparator-D2BjyITY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BkTflvYQ.js";import"./reason-parts-BymtMScj.js";import"./FloatingRootStore-DSNKSLWH.js";import"./useOpenChangeComplete-ecK3Hvtz.js";import"./index-BjaLWxHi.js";import"./index-B71ZDfNh.js";import"./useAnimationFrame-CvOhL4WE.js";import"./useOnMount-Mi5DRSMw.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CA8wQtHp.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DloStiAj.js";import"./with-selector-DasNG362.js";import"./useTimeout-Ck53_DJh.js";import"./useTransitionStatus-BbSL-QeV.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-CCrBeDcV.js";import"./useValueAsRef-DYOmnyV6.js";import"./useSetFieldFocused-aPyELQ3q.js";import"./useBaseUiId-CBfEQRG-.js";import"./getPseudoElementBounds-CNVIyRTo.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-xSxq7zk2.js";import"./useOpenInteractionType-TGPWbrjL.js";import"./useTypeahead-h6hyJQaa.js";import"./inertValue-C2-LQu7N.js";import"./CompositeList-gARvITnx.js";import"./useCompositeListItem-Dj5Bg2Uo.js";import"./usePositioner-B7i3hDJU.js";import"./DirectionContext-DSKI1vgP.js";import"./useAnchoredPopupScrollLock-DO46aT8q.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Dx5gX3Uu.js";import"./composite-DrRmP47D.js";import"./CSPContext-B2iIpBre.js";import"./sparkles-DXsTQD1H.js";import"./text-JS-kW3S5.js";import"./tooltip-cU3klvUa.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BxkHMMTL.js";import"./store-D2ezIuTN.js";import"./safePolygon-CBbHuj_k.js";import"./useFocus-Dq9-Qws7.js";import"./usePopupHandleStore-DIryhsKI.js";import"./FloatingPortalLite-ChGnuEs4.js";import"./useRender-Bjrjcuyc.js";import"./paperclip-B_mSQ9eI.js";import"./plus-ByNC_wTh.js";import"./book-open-CNwJjPes.js";import"./book-DbBMjK8b.js";import"./textarea-lIgmKjd4.js";import"./menu-parts-CMocfArO.js";import"./chevron-right-YvgG8-Xb.js";import"./circle-DeUygaim.js";import"./MenuSubmenuTrigger-DymGLCuS.js";import"./useTriggerSwitchTransition-qKDN0bhQ.js";import"./getHighlightReason-B1GN-gAi.js";import"./Separator-BHZ-vDwZ.js";import"./input-BNnyxHud.js";import"./Input-5I4eeKn2.js";import"./MenuList-DcANg6cf.js";import"./CompositeItem-BW0ORl64.js";import"./useCompositeItem-B5muK9i_.js";import"./useTriggerFocusGuards-D0_blpl-.js";import"./filter-C5yVFNf4.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BuAJab3X.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
