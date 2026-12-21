import{j as e,r as m}from"./iframe-DZlfZxgh.js";import{A as v,a as B,b as C}from"./ai-composer-CPyPFz1d.js";import{P as R,a as E,b as k}from"./prompt-input-CU0wI14v.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-DnXsOW8Z.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DwgGyBUa.js";import"./indicator-BXfP81QG.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-_KlEvkjk.js";import"./useButton-0adXIdgO.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect--hULFuDm.js";import"./useRenderElement-BatM94ws.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dooa_KMi.js";import"./createLucideIcon-DvlpatdI.js";import"./square-vF9SGxgo.js";import"./arrow-up-Bahv3XgD.js";import"./select-DaaFWiZM.js";/* empty css                    */import"./chevron-down-DraF05fB.js";import"./floating-BNEmHnI0.js";import"./check-BepVgiEf.js";import"./icon-Cy05rhX-.js";import"./SelectSeparator-CQDYsozc.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-DhWdoe4S.js";import"./reason-parts-QSjOkyVD.js";import"./FloatingRootStore-l7P0TtTF.js";import"./useOpenChangeComplete-DDzNAQ3G.js";import"./index-rqOjVtDJ.js";import"./index-BWr3JY0l.js";import"./useAnimationFrame-DWW5D_6g.js";import"./useOnMount-1wlILWuH.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CXBogrOo.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIQakX7N.js";import"./with-selector-f2NV4ki9.js";import"./useTimeout-BZrRLMR1.js";import"./useTransitionStatus-CAl2Hdxo.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-Cq1p8-0-.js";import"./useValueAsRef-D5ESP1Wr.js";import"./useSetFieldFocused-BEyKBp-s.js";import"./useBaseUiId-CWs3DqZB.js";import"./getPseudoElementBounds-D3XJehUd.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CSyC_kyA.js";import"./useOpenInteractionType-B4zKsadQ.js";import"./useTypeahead-BQNu9Q0e.js";import"./inertValue-Bj0tOMAW.js";import"./CompositeList-BvYTl8dj.js";import"./useCompositeListItem-PwCXdWTg.js";import"./usePositioner-zYdhqnYo.js";import"./DirectionContext-DfkWVFdp.js";import"./useAnchoredPopupScrollLock--tnzdbHD.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-D5Cux2pE.js";import"./composite-DrRmP47D.js";import"./CSPContext-BXdRLEsx.js";import"./sparkles-aTKKHDgf.js";import"./text-a0GiLEpS.js";import"./tooltip-DKq6Z9T2.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-BZzOQAt-.js";import"./store-CLV0Y5XP.js";import"./safePolygon-CgSLW6QN.js";import"./useFocus-B3Lu5daF.js";import"./usePopupHandleStore-CBnUUYIH.js";import"./FloatingPortalLite-Dt1FY6Jm.js";import"./useRender-BCDGkYrN.js";import"./paperclip-CBkNn4g_.js";import"./plus-CjEzilmI.js";import"./book-open-B1dC2J53.js";import"./book-Dk1uYEUK.js";import"./textarea-YOdHFzdP.js";import"./menu-parts-mr-MFzXu.js";import"./chevron-right-CsPGE5vY.js";import"./circle-Drlo9EkY.js";import"./MenuSubmenuTrigger-C_hQVm6E.js";import"./useTriggerSwitchTransition-C69cl0Ii.js";import"./getHighlightReason-C5h6_8k4.js";import"./Separator-DLfGKrty.js";import"./input-fzI3xqP0.js";import"./Input-DMhLd5IK.js";import"./MenuList-Dv9h7qKQ.js";import"./CompositeItem-eq71iws3.js";import"./useCompositeItem-NKWU8bQx.js";import"./useTriggerFocusGuards-DIh638s_.js";import"./filter-CeG9A_Rh.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BoxOJtfw.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
