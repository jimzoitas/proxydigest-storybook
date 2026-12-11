import{j as a}from"./iframe-BaHxLDyn.js";/* empty css                      */import{u as d,o as l}from"./store-D1OWYpaJ.js";import{B as v}from"./button-ClamT55_.js";import{A as c}from"./autosave-status-C8PoK8IZ.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-Bw0wQFrI.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BvId9OQu.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DgE_zgeA.js";import"./createLucideIcon-D025h-zU.js";import"./scale-Cgm7-4OE.js";import"./flask-conical-BS-ijGFV.js";import"./square-pen-ps1bsaER.js";import"./index-D7ae04uL.js";import"./index-CgrjELQy.js";import"./index-7y2eobVw.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-5t_2OfwS.js";import"./useRender-BgpRJlMI.js";import"./useRenderElement-hxtVL_gF.js";import"./Indicator-BcHb2QKX.js";import"./cn-a2cGjBH1.js";import"./Button-4a-wU9PJ.js";import"./useButton-DuY-3va6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Btq2XAFZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-B8cPouG_.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-m0deauc7.js";import"./ReactStore-CquZl_lo.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B-TgRDaL.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-9JMMWinK.js";import"./with-selector-CkzY2M-7.js";import"./FloatingRootStore-DArZkkog.js";import"./useOpenChangeComplete-DmfzNaV9.js";import"./useAnimationFrame-BKGXsTmX.js";import"./useOnMount-SNFFyrO6.js";import"./useTimeout-BwWqXscp.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CoVTcmVX.js";import"./store-B80gjRQ5.js";import"./useValueAsRef-lMeEonKZ.js";import"./useBaseUiId-BGsVXsQm.js";import"./safePolygon-Ct41Azj1.js";import"./useFocus-T1VGmixJ.js";import"./usePopupHandleStore-DFXdpWZG.js";import"./FloatingPortalLite-3PIOQS37.js";import"./usePositioner-BJv2kAkx.js";import"./DirectionContext-BDdsvN_Z.js";import"./ProxyLoader-ww25vZbN.js";import"./numeric-defaults-ob1_9KxY.js";import"./useTranslation-Ox-Yv7me.js";import"./circle-check-xa04NY1j.js";import"./circle-alert-BW1EVrUE.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const _t=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,_t as __namedExportsOrder,Ht as default};
