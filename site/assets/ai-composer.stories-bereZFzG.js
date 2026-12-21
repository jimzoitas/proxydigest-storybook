import{j as e,r as m}from"./iframe-473M46_c.js";import{A as v,a as B,b as C}from"./ai-composer-BJxRBjRx.js";import{P as R,a as E,b as k}from"./prompt-input-Br8OKkWR.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-sCUbYZ0f.js";import"./preload-helper-PPVm8Dsz.js";import"./button-RVZfhR-y.js";import"./indicator-BC8qfmlw.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-LNBmCyG6.js";import"./useButton-C20_KlVT.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BYo7Nvzs.js";import"./useRenderElement-D6w3pe3F.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DBPStCm4.js";import"./createLucideIcon-BWvRca_2.js";import"./square-BFyqDs4R.js";import"./arrow-up-Br-xveu3.js";import"./select-CKI1yTf1.js";/* empty css                    */import"./chevron-down-Bi-156tg.js";import"./floating-BNEmHnI0.js";import"./check-Dg74OEmH.js";import"./icon-DqtEMFo_.js";import"./SelectSeparator-DUDPpwyW.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CkHTWlBz.js";import"./reason-parts-Dn-mUsUm.js";import"./FloatingRootStore-D9UYe6p-.js";import"./useOpenChangeComplete-Codd9COy.js";import"./index-BVVHfLn_.js";import"./index-DhsfgeDh.js";import"./useAnimationFrame-CIaZOEhJ.js";import"./useOnMount-qTRCISn7.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CNlkUu0G.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DS7V8_rc.js";import"./with-selector-CF55ebrP.js";import"./useTimeout-D-xbTA-D.js";import"./useTransitionStatus-D7q-qPXt.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DyTO4puS.js";import"./useValueAsRef-BTqmrD4b.js";import"./useSetFieldFocused-BLPJbTDe.js";import"./useBaseUiId-CHsVR87L.js";import"./getPseudoElementBounds-DlrYHAH5.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-DupmZjRG.js";import"./useOpenInteractionType-Boz992ES.js";import"./useTypeahead-CYsPA1D6.js";import"./inertValue-YXvUB7SR.js";import"./CompositeList-DEkK2kMp.js";import"./useCompositeListItem-DgMvfa-a.js";import"./usePositioner-CGBDuagx.js";import"./DirectionContext-CHLIBynv.js";import"./useAnchoredPopupScrollLock-V8ExjVhd.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BwiwQwam.js";import"./composite-DrRmP47D.js";import"./CSPContext-CfeHSPGT.js";import"./sparkles-CQwasycx.js";import"./text-BajMzvNq.js";import"./tooltip-MM3uS-uE.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-HLccSbUK.js";import"./store-DKYcd1C5.js";import"./safePolygon-sKEdlSjv.js";import"./useFocus-Nv_Pu-Hw.js";import"./usePopupHandleStore-aLEM-kgI.js";import"./FloatingPortalLite-mwr5OuUb.js";import"./useRender-DC6iiNmO.js";import"./paperclip-BfUpFdvF.js";import"./plus-DLsusvhr.js";import"./book-open-BrSVr1vU.js";import"./book-BMuw186V.js";import"./textarea-Ptrzgf0T.js";import"./menu-parts-DlfX6ncv.js";import"./chevron-right-C7bicK6F.js";import"./circle-BtgzajM4.js";import"./MenuSubmenuTrigger-DPSwmosK.js";import"./useTriggerSwitchTransition-Cpsv824o.js";import"./getHighlightReason-MLJknvHh.js";import"./Separator-DlSwEpHd.js";import"./input-CeF4uxuN.js";import"./Input-DfxYdzq3.js";import"./MenuList-D0NPkDf4.js";import"./CompositeItem-m9y-GJSY.js";import"./useCompositeItem-Sag13okd.js";import"./useTriggerFocusGuards-DsPZOKig.js";import"./filter-C9rfY8G2.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Dhn6YzTx.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
