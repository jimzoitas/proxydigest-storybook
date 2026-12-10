import{j as e,r as m}from"./iframe-i7J4H0i-.js";import{A as v,a as B,b as C}from"./ai-composer-BOBwWlyF.js";import{P as R,a as E,b as k}from"./prompt-input-CkTGjyle.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-Csll5XSL.js";import"./preload-helper-PPVm8Dsz.js";import"./button-5wP4qFcy.js";import"./indicator-D4NjC0uu.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-D3baDISc.js";import"./useButton-CcGZA7hR.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BEGvrGLH.js";import"./useRenderElement-C_4Sdob6.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BeAwM5VX.js";import"./createLucideIcon-CTOGTvxC.js";import"./square-DRIAGd9-.js";import"./arrow-up-DcM-c7y_.js";import"./select-DPnt68J3.js";/* empty css                    */import"./chevron-down-Dka2rMZZ.js";import"./floating-BNEmHnI0.js";import"./check-fA2YdcSr.js";import"./icon-BAG-cSzF.js";import"./SelectSeparator-DKlZKgu_.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BymBJEGq.js";import"./reason-parts-BTqOeHbu.js";import"./FloatingRootStore-CThhGMP0.js";import"./useOpenChangeComplete-vcK6Zjnm.js";import"./index-C9JHNWZB.js";import"./index-BqaEnZwZ.js";import"./useAnimationFrame-DwxE80BR.js";import"./useOnMount-DluwfJR1.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-fjE7Ev60.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-D3kb4OBI.js";import"./with-selector-BmO_npoF.js";import"./useTimeout-Cb6ELCpy.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BkwXnxbF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BOGwylMK.js";import"./useValueAsRef-BSx7kni9.js";import"./useLabelableId-D2x9R2DW.js";import"./useBaseUiId-CB4Hn50s.js";import"./getPseudoElementBounds-BYaDgv6S.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CcgPv7Q_.js";import"./useOpenInteractionType-DcDKqmg7.js";import"./useTypeahead-Kr5Fgx3P.js";import"./inertValue-BtwVQ0Si.js";import"./CompositeList-BNn6kUDB.js";import"./useCompositeListItem-LwntFrxI.js";import"./usePositioner-CThXb9Bs.js";import"./DirectionContext-UM67Wly8.js";import"./useAnchoredPopupScrollLock-BJv2kncJ.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CrRH0mDq.js";import"./composite-DrRmP47D.js";import"./CSPContext-nIF0LKLA.js";import"./sparkles-BRWFORg9.js";import"./text-Cdj4OTsC.js";import"./useRender-BwMPWdfR.js";import"./paperclip-D5YPwvpU.js";import"./plus-Bcj5y8I8.js";import"./book-open-D0vGULFm.js";import"./book-DMogapp3.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-C7-p-Dmp.js";import"./TooltipProvider-BCi6pxql.js";import"./store-DKmDz6oQ.js";import"./safePolygon-D06wCyxJ.js";import"./useFocus-DTBaCCTW.js";import"./usePopupHandleStore-B5MYUN4E.js";import"./FloatingPortalLite-QT2yztxw.js";import"./textarea-CbPxGaJA.js";import"./menu-parts--0yzCspg.js";import"./chevron-right-dRLxq0sZ.js";import"./circle-Do4-HNX4.js";import"./MenuSubmenuTrigger-C8KJTCx-.js";import"./useTriggerSwitchTransition-CC3QOdSU.js";import"./getHighlightReason-BnP10I6K.js";import"./Separator-YrWi7MAl.js";import"./input-gXWFEhxl.js";import"./Input-SqO495rA.js";import"./MenuList-DKImC_ys.js";import"./CompositeItem-BOE3_gYa.js";import"./useCompositeItem-35phD0ei.js";import"./useTriggerFocusGuards-BUWipOYm.js";import"./filter-DINgut1u.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-ByiFEWO5.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},Bt={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
