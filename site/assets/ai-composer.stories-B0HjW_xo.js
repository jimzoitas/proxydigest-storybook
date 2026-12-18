import{j as e,r as m}from"./iframe-D6k73QMm.js";import{A as v,a as B,b as C}from"./ai-composer-BBcJMPh4.js";import{P as R,a as E,b as k}from"./prompt-input-CFq7ktGJ.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-PaE7De8n.js";import"./preload-helper-PPVm8Dsz.js";import"./button-yukDtyWJ.js";import"./indicator-B0G08MyP.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-Cb3enDwM.js";import"./useButton-Bd7_r3dI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useRenderElement-DLWMr79r.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Cg2NAaA6.js";import"./createLucideIcon-52Hc16Tq.js";import"./square-DhDW9lt0.js";import"./arrow-up-TZXHW0up.js";import"./select-PEW20uEu.js";/* empty css                    */import"./chevron-down-CC6gMy8C.js";import"./floating-BNEmHnI0.js";import"./check-BF2et5oU.js";import"./icon-CC_c3zbn.js";import"./SelectSeparator-DZ5e4HxL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BMV2BOb-.js";import"./reason-parts-DWHT1-1V.js";import"./FloatingRootStore-BYoLQQJX.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./useAnimationFrame-BfsboZNv.js";import"./useOnMount-DgOuQNCk.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-DtOnUjMs.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B4KGj2P0.js";import"./with-selector-Df0JNg6p.js";import"./useTimeout-6_PgqXpK.js";import"./useTransitionStatus-C7fwhdXF.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-VIzdiTlS.js";import"./useValueAsRef-CaeD96w0.js";import"./useSetFieldFocused-CBKneqea.js";import"./useBaseUiId-CwyRumm4.js";import"./getPseudoElementBounds-Fi_98rH3.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BCK7ajwh.js";import"./useOpenInteractionType-FeVgB573.js";import"./useTypeahead-BVVa1uFS.js";import"./inertValue-CtMJa9AT.js";import"./CompositeList-DneV_9l1.js";import"./useCompositeListItem-CxBtS9Xy.js";import"./usePositioner-TgvubrMy.js";import"./DirectionContext-5djFap7b.js";import"./useAnchoredPopupScrollLock-Bdw3rxd9.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Ce47K-dZ.js";import"./composite-DrRmP47D.js";import"./CSPContext-BO_hC76L.js";import"./sparkles-Dxt0lxvc.js";import"./text-Cc1B8DwV.js";import"./tooltip-AXQ4A0QT.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-bl8ZCcll.js";import"./store-B79kwABN.js";import"./safePolygon-C075Vuvf.js";import"./useFocus-BM4Wq0zy.js";import"./usePopupHandleStore-Bpa3Akzr.js";import"./FloatingPortalLite-mhAbl8KQ.js";import"./useRender-Lj5gCJuO.js";import"./paperclip-DAjKYL04.js";import"./plus-Cpd1yyc9.js";import"./book-open-CvWHB8JJ.js";import"./book-lh9HMP5n.js";import"./textarea-DSDmbW86.js";import"./menu-parts-2bO29IvM.js";import"./chevron-right-5WyGbOz7.js";import"./circle-BW31qMjA.js";import"./MenuSubmenuTrigger-BWewvvnH.js";import"./useTriggerSwitchTransition-DLz2vs2l.js";import"./getHighlightReason-JuYoHpk9.js";import"./Separator-DNDtzVBl.js";import"./input-DK594Y17.js";import"./Input-C-cZMT97.js";import"./MenuList-DqZlAW5D.js";import"./CompositeItem-13zBmsa5.js";import"./useCompositeItem-zc9xTw_l.js";import"./useTriggerFocusGuards-Bw7bFX1K.js";import"./filter-sfuOrCRf.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DswuYQR0.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
