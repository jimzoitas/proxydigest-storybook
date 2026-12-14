import{j as v}from"./iframe-dabBkAVH.js";import{T as f}from"./Typography-CjCCvOQV.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./tooltip-DMp4_4aV.js";/* empty css                 */import"./overlay-anchored-BWzux67b.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-aT0xSIxP.js";import"./useRender-DX09Giy5.js";import"./useRenderElement-rc2JF_xQ.js";import"./TooltipProvider-CAOylTV4.js";import"./ReactStore-BZMU7m-I.js";import"./index-zawmmBQJ.js";import"./index--355l5Eh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CCIHeiG3.js";import"./useIsoLayoutEffect-DgfjVeCV.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-CiFF1gwA.js";import"./with-selector-BJpiqjkU.js";import"./FloatingRootStore-D7gMhtP2.js";import"./useOpenChangeComplete-C0tDuRvw.js";import"./useAnimationFrame-B_NLnW7h.js";import"./useOnMount-C-SbQmne.js";import"./useTimeout-JezD2cwt.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DQB0EswQ.js";import"./store-CBU86Uma.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJPPZLDl.js";import"./useBaseUiId-DJyKjdf_.js";import"./safePolygon-DCTuNZTd.js";import"./useFocus-BWL9Y56d.js";import"./usePopupHandleStore-C_Dx6ZfT.js";import"./FloatingPortalLite-DIfnhDis.js";import"./usePositioner-f2iH6L6-.js";import"./DirectionContext-CLyMbx6z.js";import"./as-child-button-B8FH0c0c.js";import"./overlay-events-CNet8Y6q.js";/* empty css                            */import"./PopoverPopup-BDwQg9Qo.js";import"./useButton-CMdBFZvI.js";import"./useTriggerFocusGuards-KINf7j8W.js";import"./useOpenInteractionType-Oq8xleSm.js";import"./useValueChanged-DkgwSQeh.js";import"./inertValue-BsQm4F06.js";import"./useTriggerSwitchTransition-DJuu6mYZ.js";import"./useAnchoredPopupScrollLock-BFk9gkDz.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-DfgCjerw.js";import"./PreviewCardPopup-B5nqi3cV.js";import"./use-group-length-C8kIuvbP.js";const{expect:b,userEvent:o,within:y}=__STORYBOOK_MODULE_TEST__;function T({tone:e,weight:h,as:t,...w}){const x={...w,tone:e==="variant"?void 0:e,weight:h==="variant"?void 0:h};return t==="span"?v.jsx(f,{...x,as:"span"}):v.jsx(f,{...x,as:"p"})}const Ct={title:"Components/Content/Typography",component:f,tags:["autodocs"],parameters:{layout:"padded",controls:{include:["children","variant","tone","weight","as","tooltipIfTruncated"]},docs:{description:{component:"Proxy's text roles preserve their existing metrics: body 14px with relaxed lines, title 20px, subtitle 14px, and footnote 12px. Body-compact uses 14px/20px; caption uses 12px/16px. Section-title uses 18px/28px bold; body-large 16px/24px regular; title-compact 20px/28px semibold; detail 13.5px with relaxed lines. Both compact roles default to regular reading ink and regular weight. Variant keeps the role's ink and emphasis: footnote is muted; subtitle is semibold. Optional tone and weight change only ink or emphasis. Use as=span inside a control; all other roles remain paragraphs, not semantic headings. The host owns layout, wrapping and truncation. A truncation tooltip appears only when the actual text element overflows. See Typography.contract.json and Typography.md for anatomy, compatibility and usage."}}},args:{children:"Recipe summary",variant:"body",tone:"variant",weight:"variant",as:"p",tooltipIfTruncated:!1},argTypes:{children:{control:"text",name:"Text"},variant:{control:"inline-radio",options:["body","body-compact","title","subtitle","footnote","caption","section-title","body-large","title-compact","detail"]},tone:{control:"inline-radio",options:["variant","default","muted"],description:"Variant keeps the role's ink. Default explicitly selects regular reading ink, including on a footnote."},weight:{control:"inline-radio",options:["variant","medium","semibold"],description:"Variant keeps the role's emphasis. Medium and semibold preserve its font size and line height."},as:{control:"inline-radio",options:["p","span"]},tooltipIfTruncated:{control:"boolean"}},render:e=>v.jsx(T,{...e})},r={},a={args:{tone:"muted"}},n={args:{variant:"body-compact"}},i={args:{variant:"caption"}},s={args:{variant:"section-title"}},p={args:{variant:"body-large"}},c={args:{variant:"title-compact"}},m={args:{variant:"detail"}},l={args:{variant:"footnote",weight:"medium"}},d={args:{variant:"footnote",tone:"default"}},u={args:{as:"span",variant:"subtitle"}},g={args:{children:"A complete formulation summary",tooltipIfTruncated:!0},play:async({canvasElement:e})=>{const t=y(e).getByText("A complete formulation summary");Object.defineProperties(t,{scrollWidth:{configurable:!0,value:200},clientWidth:{configurable:!0,value:100}}),await o.hover(t),await b(await y(e.ownerDocument.body).findByRole("tooltip")).toHaveTextContent("A complete formulation summary"),await o.unhover(t),Object.defineProperties(t,{scrollWidth:{configurable:!0,value:100},clientWidth:{configurable:!0,value:100}}),await o.hover(t),await b(y(e.ownerDocument.body).queryByRole("tooltip")).not.toBeInTheDocument(),await o.unhover(t),Reflect.deleteProperty(t,"scrollWidth"),Reflect.deleteProperty(t,"clientWidth")}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:"{}",...r.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "muted"
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "body-compact"
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "caption"
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "section-title"
  }
}`,...s.parameters?.docs?.source}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "body-large"
  }
}`,...p.parameters?.docs?.source}}};c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "title-compact"
  }
}`,...c.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "detail"
  }
}`,...m.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "footnote",
    weight: "medium"
  }
}`,...l.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    variant: "footnote",
    tone: "default"
  }
}`,...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    as: "span",
    variant: "subtitle"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    children: "A complete formulation summary",
    tooltipIfTruncated: true
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const text = canvas.getByText("A complete formulation summary");
    // The story tests both branches without imposing host layout on Typography.
    Object.defineProperties(text, {
      scrollWidth: {
        configurable: true,
        value: 200
      },
      clientWidth: {
        configurable: true,
        value: 100
      }
    });
    await userEvent.hover(text);
    await expect(await within(canvasElement.ownerDocument.body).findByRole("tooltip")).toHaveTextContent("A complete formulation summary");
    await userEvent.unhover(text);
    Object.defineProperties(text, {
      scrollWidth: {
        configurable: true,
        value: 100
      },
      clientWidth: {
        configurable: true,
        value: 100
      }
    });
    await userEvent.hover(text);
    await expect(within(canvasElement.ownerDocument.body).queryByRole("tooltip")).not.toBeInTheDocument();
    await userEvent.unhover(text);
    Reflect.deleteProperty(text, "scrollWidth");
    Reflect.deleteProperty(text, "clientWidth");
  }
}`,...g.parameters?.docs?.source}}};const Et=["Playground","MutedBody","CompactBody","Caption","SectionTitle","LargeBody","CompactTitle","Detail","MediumFootnote","ReadingFootnote","InlineContent","TooltipOnlyWhenTruncated"];export{i as Caption,n as CompactBody,c as CompactTitle,m as Detail,u as InlineContent,p as LargeBody,l as MediumFootnote,a as MutedBody,r as Playground,d as ReadingFootnote,s as SectionTitle,g as TooltipOnlyWhenTruncated,Et as __namedExportsOrder,Ct as default};
