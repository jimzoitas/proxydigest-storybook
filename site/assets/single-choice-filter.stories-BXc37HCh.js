import{j as i,r as m}from"./iframe-D6k73QMm.js";import{S as l,F as p}from"./single-choice-filter-CwizkTOq.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-D02oBccg.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-CC6gMy8C.js";import"./createLucideIcon-52Hc16Tq.js";import"./AccordionPanel-hKzyLD_g.js";import"./useControlled-VIzdiTlS.js";import"./useIsoLayoutEffect-8VCqzGXI.js";import"./useRenderElement-DLWMr79r.js";import"./CompositeList-DneV_9l1.js";import"./useCompositeListItem-CxBtS9Xy.js";import"./useBaseUiId-CwyRumm4.js";import"./reason-parts-DWHT1-1V.js";import"./useCollapsiblePanel-DYiCVcdu.js";import"./useTransitionStatus-C7fwhdXF.js";import"./useAnimationFrame-BfsboZNv.js";import"./useOnMount-DgOuQNCk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-6_PgqXpK.js";import"./useValueAsRef-CaeD96w0.js";import"./useOpenChangeComplete-Fn1d6fBb.js";import"./index-DfV0GzNF.js";import"./index-CRaZcbcB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-Bd7_r3dI.js";import"./RadioGroup-D8BGc6ne.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CBKneqea.js";import"./CompositeRoot-BccxV_hb.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./DirectionContext-5djFap7b.js";import"./CompositeItem-13zBmsa5.js";import"./useCompositeItem-zc9xTw_l.js";import"./FieldItemContext-Tryw3Cj_.js";import"./useAriaLabelledBy-C_FddvHY.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BCK7ajwh.js";import"./radio-group-DmW2sWno.js";/* empty css                 */import"./check-BF2et5oU.js";import"./circle-BW31qMjA.js";import"./RadioIndicator-BeHdMPTJ.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    value: "shared"
  },
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("radio", {
      name: "Shared with me"
    })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", {
      name: "Clear Owner filter"
    }));
    await expect(canvas.getByRole("radio", {
      name: "All"
    })).toBeChecked();
    await expect(canvas.getByRole("button", {
      name: "Owner"
    })).toHaveFocus();
  }
}`,...a.parameters?.docs?.source}}};const ce=["Owner","RestoredSelection"];export{o as Owner,a as RestoredSelection,ce as __namedExportsOrder,pe as default};
