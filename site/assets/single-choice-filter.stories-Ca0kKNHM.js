import{j as i,r as m}from"./iframe-cUeDJAr2.js";import{S as l,F as p}from"./single-choice-filter-CE4vCd77.js";import"./preload-helper-PPVm8Dsz.js";import"./active-filters-Btu1jkCS.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./chevron-down-D4JqnBAu.js";import"./createLucideIcon-DCsXxUry.js";import"./AccordionPanel-3-SobGR7.js";import"./useControlled-CPYSsKAf.js";import"./useIsoLayoutEffect-9rIukrrn.js";import"./useRenderElement-DNbPAAoI.js";import"./CompositeList-Dn-B9cCX.js";import"./useCompositeListItem-CHIcGvW5.js";import"./useBaseUiId-DQRWrl4_.js";import"./reason-parts-B_gu3GQp.js";import"./useCollapsiblePanel-LkznTHxs.js";import"./useTransitionStatus-BjoSMSyW.js";import"./useAnimationFrame-D-Ebw1lw.js";import"./useOnMount-D4k0xYOx.js";import"./formatErrorMessage-ChoxhDD1.js";import"./addEventListener-C7Nm7Zds.js";import"./useTimeout-DexAlhkd.js";import"./useValueAsRef-B6OAFcUn.js";import"./useOpenChangeComplete-B-S_ik-r.js";import"./index-UQslKhgj.js";import"./index-BG32Knqh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useButton-30pBve5G.js";import"./RadioGroup-Cx7TkTdy.js";import"./visuallyHidden-BsIGJQ4u.js";import"./useSetFieldFocused-CLkjF-0i.js";import"./CompositeRoot-WAUyISBo.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-DHzQF5c-.js";import"./CompositeItem-BrawzWWy.js";import"./useCompositeItem-8UEU4J0L.js";import"./FieldItemContext-OcceXKfT.js";import"./useAriaLabelledBy-fYnSsvzP.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CH_4Av-C.js";import"./radio-group-BS4g0o_q.js";/* empty css                 */import"./check-Dtq8lJX4.js";import"./circle-DowI6d-l.js";import"./RadioIndicator-DFTgnudS.js";const{expect:r,fn:c,userEvent:u,within:d}=__STORYBOOK_MODULE_TEST__;function h(e){const[t,s]=m.useState(e.value);return i.jsx(p,{defaultOpen:[e.sectionValue],children:i.jsx(l,{...e,value:t,onValueChange:n=>{s(n),e.onValueChange(n)}})})}const pe={title:"Design System Package/Filtering/Single Choice Filter",component:l,args:{sectionValue:"owner",title:"Owner",options:[{value:"all",label:"All"},{value:"mine",label:"Mine"},{value:"shared",label:"Shared with me"}],value:"all",defaultValue:"all",onValueChange:c(),labels:{clear:"Clear",clearFilter:e=>`Clear ${e} filter`}},render:e=>i.jsx(h,{...e},e.value),parameters:{docs:{description:{component:"Use a single-choice sidebar filter when exactly one option stays selected. The default counts as zero. Selecting any other option adds one active filter with the option label as its summary. Clear restores the default. The host supplies labels, option values and query behavior."}}}},o={},a={args:{value:"shared"},play:async({canvasElement:e})=>{const t=d(e);await r(t.getByRole("radio",{name:"Shared with me"})).toBeChecked(),await u.click(t.getByRole("button",{name:"Clear Owner filter"})),await r(t.getByRole("radio",{name:"All"})).toBeChecked(),await r(t.getByRole("button",{name:"Owner"})).toHaveFocus()}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
